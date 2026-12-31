'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { startParticleFallback } from './particle-fallback';
import './particle-hero.css';

const vertexSource = `
attribute vec2 a_from;
attribute vec2 a_to;
attribute float a_seed;
uniform float u_progress;
uniform float u_time;
uniform float u_burst;
uniform vec2 u_pointer;
uniform vec2 u_resolution;
uniform float u_pointerActive;
uniform float u_pixelRatio;
varying float v_seed;
void main() {
  float progress = smoothstep(0.0, 1.0, u_progress);
  vec2 pos = mix(a_from, a_to, progress);
  float wave = sin(progress * 3.14159265);
  float angle = a_seed * 6.2831853 + u_time * 0.45;
  pos += vec2(cos(angle), sin(angle)) * wave * (0.025 + 0.035 * a_seed);
  vec2 deltaPx = (pos - u_pointer) * u_resolution * 0.5;
  float distancePx = length(deltaPx);
  vec2 direction = distancePx > 0.01 ? deltaPx / distancePx : vec2(0.0, 1.0);
  float pushPx = (1.0 - smoothstep(0.0, 135.0, distancePx)) * 38.0 * u_pointerActive;
  pos += direction * pushPx * 2.0 / u_resolution;
  vec2 burstDirection = normalize(vec2(cos(a_seed * 69.1), sin(a_seed * 69.1)) + vec2(0.001));
  pos += burstDirection * u_burst * (0.035 + a_seed * 0.12);
  gl_Position = vec4(pos, 0.0, 1.0);
  gl_PointSize = (1.8 + a_seed * 1.8) * u_pixelRatio;
  v_seed = a_seed;
}`;
const fragmentSource = `
precision mediump float;
varying float v_seed;
void main() {
  float r = length(gl_PointCoord - vec2(0.5)) * 2.0;
  float alpha = (1.0 - smoothstep(0.08, 1.0, r)) * 0.75;
  vec3 blue = vec3(0.302, 0.549, 1.0);
  vec3 pink = vec3(1.0, 0.4, 0.6);
  vec3 yellow = vec3(1.0, 0.824, 0.247);
  vec3 color = v_seed > 0.9 ? yellow : mix(blue, pink, smoothstep(0.1, 0.88, v_seed));
  gl_FragColor = vec4(color, alpha);
}`;

function interactive(target: EventTarget | null) {
  return target instanceof Element && !!target.closest('a,button,input,textarea,select,label,[role="button"]');
}

export default function ParticleHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const textRef = useRef('');
  const updateRef = useRef<(() => void) | null>(null);
  const [name, setName] = useState('');
  const [webglAvailable, setWebglAvailable] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const launchFallback = () => {
      const fallback = startParticleFallback(canvas, textRef);
      if (!fallback) { setWebglAvailable(false); return; }
      updateRef.current = fallback.update;
      return () => { fallback.destroy(); updateRef.current = null; };
    };
    const gl = canvas.getContext('webgl', { alpha: true, antialias: false });
    if (!gl) return launchFallback();
    const gpu = gl;
    let disposed = false;
    let raf = 0;
    let count = 0;
    let from = new Float32Array();
    let to = new Float32Array();
    let seeds = new Float32Array();
    let start = 0;
    let lastSwap = 0;
    let alternate = false;
    let pointerX = 0, pointerY = 0, pointerActive = 0, burstAt = -10000;
    let down: { x: number; y: number; scroll: number; time: number } | null = null;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

    function shader(type: number, source: string) {
      const s = gpu.createShader(type);
      if (!s) throw new Error('Could not create shader');
      gpu.shaderSource(s, source); gpu.compileShader(s);
      if (!gpu.getShaderParameter(s, gpu.COMPILE_STATUS)) { gpu.deleteShader(s); throw new Error('Could not compile shader'); }
      return s;
    }
    let program: WebGLProgram;
    try {
      const vs = shader(gpu.VERTEX_SHADER, vertexSource), fs = shader(gpu.FRAGMENT_SHADER, fragmentSource);
      const created = gpu.createProgram();
      if (!created) throw new Error('Could not create program');
      program = created; gpu.attachShader(program, vs); gpu.attachShader(program, fs); gpu.linkProgram(program);
      gpu.deleteShader(vs); gpu.deleteShader(fs);
      if (!gpu.getProgramParameter(program, gpu.LINK_STATUS)) throw new Error('Could not link program');
    } catch { return launchFallback(); }
    gpu.useProgram(program);
    const fromBuffer = gpu.createBuffer(), toBuffer = gpu.createBuffer(), seedBuffer = gpu.createBuffer();
    if (!fromBuffer || !toBuffer || !seedBuffer) { gpu.deleteProgram(program); return launchFallback(); }
    const bufferFrom: WebGLBuffer = fromBuffer, bufferTo: WebGLBuffer = toBuffer, bufferSeed: WebGLBuffer = seedBuffer;
    const attrs = { from: gpu.getAttribLocation(program, 'a_from'), to: gpu.getAttribLocation(program, 'a_to'), seed: gpu.getAttribLocation(program, 'a_seed') };
    const uniform = (key: string) => gpu.getUniformLocation(program, key);
    const u = { progress: uniform('u_progress'), time: uniform('u_time'), burst: uniform('u_burst'), pointer: uniform('u_pointer'), resolution: uniform('u_resolution'), active: uniform('u_pointerActive'), ratio: uniform('u_pixelRatio') };
    const mask = document.createElement('canvas'); mask.width = 1024; mask.height = 300;
    const ctx = mask.getContext('2d', { willReadFrequently: true });
    if (!ctx) { gpu.deleteBuffer(bufferFrom); gpu.deleteBuffer(bufferTo); gpu.deleteBuffer(bufferSeed); gpu.deleteProgram(program); return launchFallback(); }
    const maskCtx: CanvasRenderingContext2D = ctx;
    let width = 1, height = 1, ratio = 1;
    function bind(buffer: WebGLBuffer, attr: number, data: Float32Array, size: number) {
      gpu.bindBuffer(gpu.ARRAY_BUFFER, buffer); gpu.bufferData(gpu.ARRAY_BUFFER, data, gpu.DYNAMIC_DRAW);
      gpu.enableVertexAttribArray(attr); gpu.vertexAttribPointer(attr, size, gpu.FLOAT, false, 0, 0);
    }
    function makeShape(word: string) {
      const result = new Float32Array(count * 2);
      maskCtx.clearRect(0, 0, mask.width, mask.height);
      let fontSize = 255;
      maskCtx.font = `800 ${fontSize}px "Bricolage Grotesque", sans-serif`;
      const measured = maskCtx.measureText(word).width;
      if (measured > 950) fontSize *= 950 / measured;
      maskCtx.font = `800 ${fontSize}px "Bricolage Grotesque", sans-serif`;
      maskCtx.textAlign = 'center'; maskCtx.textBaseline = 'middle'; maskCtx.fillStyle = '#fff';
      maskCtx.fillText(word, mask.width / 2, mask.height / 2);
      const pixels = maskCtx.getImageData(0, 0, mask.width, mask.height).data;
      const candidates: number[] = [];
      for (let y = 0; y < mask.height; y += 2) for (let x = 0; x < mask.width; x += 2) if (pixels[(y * mask.width + x) * 4 + 3] > 100) candidates.push(x, y);
      if (!candidates.length) return result;
      const pairCount = candidates.length / 2;
      // Match horizontal and vertical scales in screen pixels to preserve the letter proportions.
      const shapeWidthPx = Math.min(width * 0.98, 1640);
      const shapeHeightPx = shapeWidthPx * mask.height / mask.width;
      const maxHeightPx = height * 0.42;
      const scale = Math.min(1, maxHeightPx / shapeHeightPx);
      for (let i = 0; i < count; i++) {
        const pick = Math.floor(Math.random() * pairCount) * 2;
        result[i * 2] = ((candidates[pick] / mask.width) * 2 - 1) * shapeWidthPx * scale / width;
        result[i * 2 + 1] = 0.46 + (1 - candidates[pick + 1] / mask.height * 2) * shapeHeightPx * scale / height;
      }
      return result;
    }
    function progress(now: number) { return motion.matches ? 1 : Math.min(1, Math.max(0, (now - start) / 900)); }
    function change(word: string, immediate = false) {
      const now = performance.now();
      const t = progress(now); const eased = t * t * (3 - 2 * t);
      const current = new Float32Array(count * 2);
      for (let i = 0; i < current.length; i++) current[i] = from[i] + (to[i] - from[i]) * eased;
      from = current; to = makeShape(word); start = immediate ? now - 1000 : now;
      bind(bufferFrom, attrs.from, from, 2); bind(bufferTo, attrs.to, to, 2);
    }
    function resize() {
      width = Math.max(1, window.innerWidth); height = Math.max(1, window.innerHeight); ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = Math.round(width * ratio); canvas!.height = Math.round(height * ratio); gpu.viewport(0, 0, canvas!.width, canvas!.height);
      count = width <= 768 ? 7000 : 14000;
      seeds = Float32Array.from({ length: count }, () => Math.random());
      to = makeShape(textRef.current || (alternate ? 'DESIGNER' : 'DEVELOPER')); from = to.slice(); start = performance.now() - 1000;
      bind(bufferFrom, attrs.from, from, 2); bind(bufferTo, attrs.to, to, 2); bind(bufferSeed, attrs.seed, seeds, 1);
    }
    function draw(now: number) {
      if (disposed || document.hidden) return;
      if (!motion.matches && !textRef.current && now - lastSwap >= 4000) { alternate = !alternate; lastSwap = now; change(alternate ? 'DESIGNER' : 'DEVELOPER'); }
      gpu.clearColor(0, 0, 0, 0); gpu.clear(gpu.COLOR_BUFFER_BIT);
      gpu.enable(gpu.BLEND); gpu.blendFunc(gpu.SRC_ALPHA, gpu.ONE);
      gpu.uniform1f(u.progress, progress(now)); gpu.uniform1f(u.time, motion.matches ? 0 : now / 1000);
      const elapsed = (now - burstAt) / 1000;
      gpu.uniform1f(u.burst, !motion.matches && elapsed >= 0 && elapsed < 1 ? Math.sin(elapsed * Math.PI) * Math.exp(-elapsed * 1.8) : 0);
      gpu.uniform2f(u.pointer, pointerX, pointerY); gpu.uniform2f(u.resolution, width, height); gpu.uniform1f(u.active, motion.matches ? 0 : pointerActive); gpu.uniform1f(u.ratio, ratio);
      gpu.drawArrays(gpu.POINTS, 0, count); raf = requestAnimationFrame(draw);
    }
    function onMove(event: PointerEvent) { pointerX = event.clientX / width * 2 - 1; pointerY = 1 - event.clientY / height * 2; pointerActive = interactive(event.target) ? 0 : 1; }
    function onDown(event: PointerEvent) { down = interactive(event.target) ? null : { x: event.clientX, y: event.clientY, scroll: window.scrollY, time: performance.now() }; }
    function onUp(event: PointerEvent) { if (down && !interactive(event.target) && Math.hypot(event.clientX - down.x, event.clientY - down.y) < 10 && Math.abs(window.scrollY - down.scroll) < 4 && performance.now() - down.time < 500) burstAt = performance.now(); down = null; }
    function visibility() { cancelAnimationFrame(raf); if (!document.hidden && !disposed) { lastSwap = performance.now(); raf = requestAnimationFrame(draw); } }
    function onMotion() { change(textRef.current || (alternate ? 'DESIGNER' : 'DEVELOPER'), motion.matches); }
    updateRef.current = () => { lastSwap = performance.now(); change(textRef.current || (alternate ? 'DESIGNER' : 'DEVELOPER')); };
    window.addEventListener('resize', resize); window.addEventListener('pointermove', onMove, { passive: true }); window.addEventListener('pointerdown', onDown, { passive: true }); window.addEventListener('pointerup', onUp, { passive: true }); document.addEventListener('visibilitychange', visibility); motion.addEventListener('change', onMotion);
    document.fonts.load('800 100px "Bricolage Grotesque"').then(() => document.fonts.ready).catch(() => undefined).then(() => { if (disposed) return; resize(); lastSwap = performance.now(); raf = requestAnimationFrame(draw); });
    return () => { disposed = true; cancelAnimationFrame(raf); window.removeEventListener('resize', resize); window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerdown', onDown); window.removeEventListener('pointerup', onUp); document.removeEventListener('visibilitychange', visibility); motion.removeEventListener('change', onMotion); gpu.deleteBuffer(bufferFrom); gpu.deleteBuffer(bufferTo); gpu.deleteBuffer(bufferSeed); gpu.deleteProgram(program); updateRef.current = null; };
  }, []);

  function onName(value: string) { const next = Array.from(value).slice(0, 14).join(''); textRef.current = next.trim(); setName(next); updateRef.current?.(); }
  return <section className="particle-hero" aria-labelledby="particle-title"><canvas ref={canvasRef} className="particle-canvas" aria-hidden="true" /><div className="particle-content"><p className="particle-kicker">Kashish Shah · Forward Deployed Engineer at Lily AI</p><h1 id="particle-title">I build and I design.</h1><p>I build applied AI systems and products, and design how people experience them.</p>{webglAvailable && <label className="particle-label" htmlFor="particle-name">Type your name <span>{Array.from(name).length} / 14</span><input id="particle-name" type="text" value={name} onChange={e => onName(e.target.value)} autoComplete="off" placeholder="Your name" /></label>}<div className="particle-actions"><Link href="/work">View work ↗</Link><Link href="/resume">View résumé ↗</Link></div></div></section>;
}

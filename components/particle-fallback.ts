type WordRef = { current: string };

// Canvas 2D keeps the scene usable when a browser disables WebGL.
export function startParticleFallback(source: HTMLCanvasElement, wordRef: WordRef) {
  const canvas = document.createElement('canvas');
  canvas.className = source.className;
  canvas.setAttribute('aria-hidden', 'true');
  source.parentElement?.insertBefore(canvas, source.nextSibling);
  const ctx = canvas.getContext('2d');
  const mask = document.createElement('canvas'); mask.width = 1024; mask.height = 300;
  const sample = mask.getContext('2d', { willReadFrequently: true });
  if (!ctx || !sample) { canvas.remove(); return null; }
  const drawCtx: CanvasRenderingContext2D = ctx;
  const sampleCtx: CanvasRenderingContext2D = sample;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let width = 1, height = 1, count = 0, ratio = 1, raf = 0, disposed = false, alternate = false, lastSwap = 0, start = 0, burstAt = -10000;
  let from = new Float32Array(), to = new Float32Array(), colors: string[] = [];
  let px = -1000, py = -1000, down: { x:number; y:number; scroll:number; time:number } | null = null;
  const isControl = (target: EventTarget | null) => target instanceof Element && !!target.closest('a,button,input,textarea,select,label,[role="button"]');
  function shape(word: string) {
    const result = new Float32Array(count * 2);
    sampleCtx.clearRect(0, 0, mask.width, mask.height);
    let fontSize = 255;
    sampleCtx.font = `800 ${fontSize}px "Bricolage Grotesque", sans-serif`;
    const measured = sampleCtx.measureText(word).width;
    if (measured > 950) fontSize *= 950 / measured;
    sampleCtx.font = `800 ${fontSize}px "Bricolage Grotesque", sans-serif`;
    sampleCtx.textAlign = 'center'; sampleCtx.textBaseline = 'middle'; sampleCtx.fillStyle = '#fff'; sampleCtx.fillText(word, 512, 150);
    const data = sampleCtx.getImageData(0,0,1024,300).data, candidates: number[] = [];
    for (let y=0;y<300;y+=2) for (let x=0;x<1024;x+=2) if (data[(y*1024+x)*4+3]>100) candidates.push(x,y);
    if (!candidates.length) return result;
    const shapeWidth = Math.min(width * .98, 1640), shapeHeight = shapeWidth * 300 / 1024, scale = Math.min(1, height * .42 / shapeHeight);
    for (let i=0;i<count;i++) { const k=Math.floor(Math.random()*(candidates.length/2))*2; result[i*2]=width/2+(candidates[k]/1024-.5)*shapeWidth*scale; result[i*2+1]=height*.27+(candidates[k+1]/300-.5)*shapeHeight*scale; }
    return result;
  }
  function progress(now:number) { return motion.matches ? 1 : Math.min(1,Math.max(0,(now-start)/900)); }
  function change(word:string, immediate=false) {
    const now=performance.now(), t=progress(now), eased=t*t*(3-2*t), current=new Float32Array(count*2);
    for(let i=0;i<current.length;i++) current[i]=from[i]+(to[i]-from[i])*eased;
    from=current;to=shape(word);start=immediate?now-1000:now;
  }
  function resize() {
    width=Math.max(1,innerWidth);height=Math.max(1,innerHeight);ratio=Math.min(devicePixelRatio||1,1.5);
    canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);drawCtx.setTransform(ratio,0,0,ratio,0,0);
    count=width<=768?3500:5000;colors=Array.from({length:count},()=>{const r=Math.random();return r>.9?'#ffd23f':r>.49?'#ff6699':'#4d8cff'});
    to=shape(wordRef.current||(alternate?'DESIGNER':'DEVELOPER'));from=to.slice();start=performance.now()-1000;
  }
  function frame(now:number) {
    if(disposed||document.hidden)return;
    if(!motion.matches&&!wordRef.current&&now-lastSwap>=4000){alternate=!alternate;lastSwap=now;change(alternate?'DESIGNER':'DEVELOPER')}
    const t=progress(now), eased=t*t*(3-2*t), wave=Math.sin(t*Math.PI), elapsed=(now-burstAt)/1000;
    const burst=!motion.matches&&elapsed>=0&&elapsed<1?Math.sin(elapsed*Math.PI)*Math.exp(-elapsed*1.8):0;
    drawCtx.clearRect(0,0,width,height);drawCtx.globalCompositeOperation='lighter';drawCtx.globalAlpha=.8;
    for(let i=0;i<count;i++){
      let x=from[i*2]+(to[i*2]-from[i*2])*eased, y=from[i*2+1]+(to[i*2+1]-from[i*2+1])*eased;
      const angle=i*2.399963+now*.00045;x+=Math.cos(angle)*wave*12;y+=Math.sin(angle)*wave*12;
      if(!motion.matches){const dx=x-px,dy=y-py,dist=Math.hypot(dx,dy);if(dist<135&&dist>.01){const push=(1-dist/135)*38;x+=dx/dist*push;y+=dy/dist*push}x+=Math.cos(i)*burst*65;y+=Math.sin(i)*burst*65;}
      drawCtx.fillStyle=colors[i];drawCtx.beginPath();drawCtx.arc(x,y,1.15,0,Math.PI*2);drawCtx.fill();
    }
    drawCtx.globalAlpha=1;drawCtx.globalCompositeOperation='source-over';raf=requestAnimationFrame(frame);
  }
  function move(e:PointerEvent){if(isControl(e.target)){px=-1000;py=-1000}else{px=e.clientX;py=e.clientY}}
  function downEvent(e:PointerEvent){down=isControl(e.target)?null:{x:e.clientX,y:e.clientY,scroll:scrollY,time:performance.now()}}
  function upEvent(e:PointerEvent){if(down&&!isControl(e.target)&&Math.hypot(e.clientX-down.x,e.clientY-down.y)<10&&Math.abs(scrollY-down.scroll)<4&&performance.now()-down.time<500)burstAt=performance.now();down=null}
  function visibility(){cancelAnimationFrame(raf);if(!document.hidden&&!disposed){lastSwap=performance.now();raf=requestAnimationFrame(frame)}}
  function motionChange(){change(wordRef.current||(alternate?'DESIGNER':'DEVELOPER'),motion.matches)}
  window.addEventListener('resize',resize);window.addEventListener('pointermove',move,{passive:true});window.addEventListener('pointerdown',downEvent,{passive:true});window.addEventListener('pointerup',upEvent,{passive:true});document.addEventListener('visibilitychange',visibility);motion.addEventListener('change',motionChange);
  document.fonts.load('800 100px "Bricolage Grotesque"').then(()=>document.fonts.ready).catch(()=>undefined).then(()=>{if(disposed)return;resize();lastSwap=performance.now();raf=requestAnimationFrame(frame)});
  return { update:()=>{lastSwap=performance.now();change(wordRef.current||(alternate?'DESIGNER':'DEVELOPER'))}, destroy:()=>{disposed=true;cancelAnimationFrame(raf);window.removeEventListener('resize',resize);window.removeEventListener('pointermove',move);window.removeEventListener('pointerdown',downEvent);window.removeEventListener('pointerup',upEvent);document.removeEventListener('visibilitychange',visibility);motion.removeEventListener('change',motionChange);canvas.remove()} };
}

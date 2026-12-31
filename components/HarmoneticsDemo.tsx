'use client';
import { useEffect, useRef, useState } from 'react';

const choices = [
  { word: 'Water', icon: '💧', frequency: 392 },
  { word: 'Play', icon: '⚽', frequency: 494 },
  { word: 'Hug', icon: '🤗', frequency: 587 },
];

export default function HarmoneticsDemo() {
  const audio = useRef<AudioContext | null>(null);
  const playing = useRef<OscillatorNode | null>(null);
  const request = useRef(0);
  const [message, setMessage] = useState('');

  useEffect(() => () => {
    request.current++;
    if (playing.current) { try { playing.current.stop(); } catch { /* Already stopped. */ } }
    if (audio.current && audio.current.state !== 'closed') void audio.current.close().catch(() => {});
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  }, []);

  async function play(word: string, frequency: number) {
    const current = ++request.current;
    if (playing.current) { try { playing.current.stop(); } catch { /* Already stopped. */ } playing.current = null; }
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    setMessage('');
    try {
      audio.current ??= new AudioContext();
      const ctx = audio.current;
      if (ctx.state !== 'running') await ctx.resume();
      if (current !== request.current) return;
      if (ctx.state !== 'running') throw new Error('Audio is unavailable');
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const now = ctx.currentTime;
      osc.frequency.value = frequency;
      gain.gain.setValueAtTime(.12, now);
      gain.gain.exponentialRampToValueAtTime(.001, now + .45);
      osc.connect(gain); gain.connect(ctx.destination);
      playing.current = osc;
      osc.onended = () => {
        osc.disconnect(); gain.disconnect();
        if (playing.current === osc) playing.current = null;
        if (current !== request.current) return;
        if ('speechSynthesis' in window && 'SpeechSynthesisUtterance' in window) {
          window.speechSynthesis.speak(new SpeechSynthesisUtterance(word));
          setMessage(`${word} selected.`);
        } else setMessage(`${word} selected. Spoken feedback is unavailable in this browser.`);
      };
      osc.start(now); osc.stop(now + .45);
    } catch {
      if (current === request.current) setMessage('Audio is unavailable. Check your browser or device sound settings.');
    }
  }

  return <><div className="choice-grid">{choices.map(choice => <button type="button" key={choice.word} className={'choice choice-' + choice.word.toLowerCase()} onClick={() => void play(choice.word, choice.frequency)}><span aria-hidden="true">{choice.icon}</span>{choice.word}</button>)}</div><p className="demo-status" role="status">{message}</p></>;
}

'use client';

import { useEffect, useRef, useState } from 'react';

type Stage = 'idle' | 'rules' | 'judge' | 'flagged' | 'fixed';

const messages: Record<Stage, string> = {
  idle: 'The fictional product copy is ready for a sample review.',
  rules: 'Checking the copy for unsupported claims.',
  judge: 'The rule found a medical claim. The simulated judge is reviewing context.',
  flagged: 'Both checks flagged the unsupported claim. A revised sample is available.',
  fixed: 'The revised sample removes the unsupported claim.',
};

export default function ReleaseCheck() {
  const [stage, setStage] = useState<Stage>('idle');
  const [isRevised, setIsRevised] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const run = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setIsRevised(false);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setStage('flagged');
      return;
    }
    setStage('rules');
    timers.current.push(setTimeout(() => setStage('judge'), 550));
    timers.current.push(setTimeout(() => setStage('flagged'), 1250));
  };

  const completed = stage === 'flagged' || stage === 'fixed';
  const rule = stage === 'fixed' ? 'Original draft flagged: medical claim had no supplied evidence' : stage === 'idle' ? 'Waiting to run' : stage === 'rules' ? 'Checking product claims…' : 'Flagged: medical claim has no supplied evidence';
  const judge = stage === 'fixed' ? 'Original draft flagged: claim was unsupported' : stage === 'idle' || stage === 'rules' ? 'Waiting for rules…' : stage === 'judge' ? 'Reviewing claim and context…' : 'Flagged: “cures eczema in 24 hours” is unsupported';
  const verdict = stage === 'fixed' ? 'Revised sample' : stage === 'flagged' ? 'Needs revision' : stage === 'idle' ? 'Not checked' : 'Checking';

  return (
    <div className={`ins-check ins-check--${stage}`}>
      <div className="ins-check__top"><span>FICTIONAL PRODUCT COPY / SAMPLE 001</span><span>SIMULATED DEMO</span></div>
      <div className="ins-check__draft"><span className="ins-kicker">{isRevised ? 'REVISED SAMPLE' : 'GENERATED DRAFT'}</span><p>{isRevised ? 'A lightweight daily moisturizer for a comfortable, hydrated feel.' : <>A lightweight daily moisturizer that <mark>cures eczema in 24 hours.</mark></>}</p></div>
      <div className="ins-check__steps">
        <div><small>01 / DETERMINISTIC RULE</small><strong>{rule}</strong></div>
        <div><small>02 / AI JUDGE · SIMULATED</small><strong>{judge}</strong></div>
        <div><small>RELEASE VERDICT</small><strong>{verdict}</strong></div>
      </div>
      <div className="ins-check__actions"><div><button type="button" onClick={run} disabled={stage === 'rules' || stage === 'judge'}>{completed ? 'Run again ↗' : 'Run release check ↗'}</button>{(stage === 'flagged' || stage === 'fixed') && <button className="ins-check__fix" type="button" onClick={() => { setIsRevised(true); setStage('fixed'); }}>{stage === 'fixed' ? 'Safer edit shown' : 'Show safer edit ↗'}</button>}</div><p role="status" aria-live="polite">{messages[stage]}</p></div>
      <p className="ins-check__note">Invented sample data. This shows a review idea, not Lily AI’s tools, clients, or internal process.</p>
    </div>
  );
}

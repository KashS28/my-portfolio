'use client';
import { useState, type PointerEvent } from 'react';

export default function Compare() {
  const [value, setValue] = useState(62);
  const heading = 'I build AI systems people can trust, and design how they feel to use.';
  function move(event: PointerEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    if (bounds.width) setValue(Math.max(0, Math.min(100, Math.round((event.clientX - bounds.left) / bounds.width * 100))));
  }
  return <><div className="cmp" style={{'--p': `${value}%`} as React.CSSProperties} onPointerDown={event => { event.currentTarget.setPointerCapture(event.pointerId); move(event); }} onPointerMove={event => { if (event.currentTarget.hasPointerCapture(event.pointerId)) move(event); }}><div className="face"><h1>{heading}</h1></div><div className="face code" aria-hidden="true"><div className="compare-heading">{heading}</div><span>h1 {'{'} font: 700 clamp(2.4rem, 7vw, 4.6rem) {'}'}</span></div><i aria-hidden="true" /></div><label className="ctl">Compare design and code<input type="range" min="0" max="100" value={value} onChange={event => setValue(Number(event.target.value))} aria-valuetext={`${value}% design, ${100-value}% code`} /></label></>;
}

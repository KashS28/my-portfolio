import { pageMetadata } from '../metadata';
import Link from 'next/link';
import InnerEffects from '../../components/InnerEffects';
import '../inner-pages.css';
export const metadata = pageMetadata('Experience', 'Explore Kashish Shah’s experience in applied AI, machine learning, and research.', '/work');
const roles=[
 {title:'Forward Deployed Engineer',company:'Lily AI',date:'2026–present',tags:['LLM evaluation','Validation'],metric:'6,797',label:'products audited; 1,080 records corrected',detail:'Reduced model cost about 100× on a 226-product rewrite batch.'},
 {title:'Machine Learning Engineer',company:'SquareResults',date:'2025–2026',tags:['Machine learning','Résumé matching'],metric:'500+',label:'résumés processed per batch',detail:'Led four engineers on résumé matching.'},
 {title:'Machine Learning Engineer',company:'KAP Ventures',date:'2025',tags:['Machine learning','AI products'],metric:'20K+',label:'users in two months',detail:'Built an AI fashion assistant and reduced latency from 3.2s to 1.9s.'},
 {title:'AI and data research',company:'Northeastern University',date:'2024',tags:['Research','Machine learning'],metric:'2',label:'research areas',detail:'Machine learning research on infant autism and depression.'},
];
export default function Work(){return <main id="main-content" className="inner-page"><InnerEffects/><div className="inner-wrap"><p className="inner-eyebrow">Experience / 01</p><h1>Where I’ve <em>shipped.</em></h1><p className="inner-intro">Engineering, research, and products built for people.</p><div className="timeline">{roles.map(role=><article className="job reveal" key={role.company}><div><p className="role-date">{role.company} · {role.date}</p><h2>{role.title}</h2><div className="tags">{role.tags.map(tag=><span key={tag}>{tag}</span>)}</div></div><div><strong className="metric">{role.metric}</strong><p>{role.label}</p><p>{role.detail}</p></div></article>)}</div><section className="inner-section reveal"><p className="inner-eyebrow">The foundations</p><h2>Education</h2><div className="education"><div><h3>Northeastern University</h3><p>Master’s in Electrical and Computer Engineering.</p></div><div><h3>KJ Somaiya College of Engineering</h3><p>Bachelor’s in Electrical, Electronics and Communications Engineering.</p></div></div><Link className="inner-link" href="/resume">Full résumé ↗</Link></section></div></main>}

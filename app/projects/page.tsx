import { pageMetadata } from '../metadata';
import Link from 'next/link';
import InnerEffects from '../../components/InnerEffects';
import '../inner-pages.css';
export const metadata=pageMetadata('Projects','Selected AI, software engineering, and accessibility projects by Kashish Shah.','/projects');
const items=[
 {name:'Harmonetics',description:'Music-based communication for autistic toddlers.',href:'/harmonetics',icon:'♪',label:'Accessible communication'},
 {name:'Lock-In Police',description:'A macOS focus tool using computer vision to detect phone distraction.',href:'/lock-in-police',icon:'◎',label:'Computer vision'},
 {name:'ISO compliance Q&A',description:'Retrieval-based question answering for ISO compliance documentation.',href:'/compliance-qa',icon:'↗',label:'Applied AI'},
 {name:'MindScope',description:'Mental health dashboard.',href:'https://github.com/KashS28/mindscope-mental-health-dashboard',icon:'◉',label:'Dashboard'},
 {name:'3D Gaussian Splatting',description:'Exploring real-time reconstruction and interactive viewing.',href:'',icon:'✳',label:'3D exploration'},
 {name:'TheSpiralSquad',description:'Co-founded a digital agency from February to August 2023: 30+ clients, 18 web apps, and a team of 5.',href:'',icon:'✦',label:'Design and development'},
 {name:'Order Execution Engine',description:'Systems project.',href:'https://github.com/KashS28/order-execution-engine',icon:'⇄',label:'Systems'},
];
export default function Projects(){return <main id="main-content" className="inner-page"><InnerEffects/><div className="inner-wrap"><p className="inner-eyebrow">Selected work / 02</p><h1>Things I <em>made.</em></h1><p className="inner-intro">Ideas explored, built, and shared.</p><div className="project-list">{items.map((item,i)=>{const card=<><div className="project-art" aria-hidden="true"><span>{item.icon}</span><small>0{i+1}</small></div><div className="project-copy"><p className="inner-eyebrow">{item.label}</p><h2>{item.name}</h2><p>{item.description}</p>{item.href&&<span className="inner-link">Explore project ↗</span>}</div></>;return item.href?<Link key={item.name} className="project-card reveal" href={item.href}>{card}</Link>:<div key={item.name} className="project-card reveal">{card}</div>})}</div></div></main>}

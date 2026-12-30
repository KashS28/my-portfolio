import { pageMetadata } from '../metadata';
export const metadata = pageMetadata('Contact', 'Get in touch with Kashish Shah about engineering, AI, and product work.', '/contact');
import Link from 'next/link';
export default function Contact(){return <main className="w" id="main-content"><h1>Contact</h1><p>Want to talk about my work? Get in touch.</p><p><a href="mailto:kashishah2804@gmail.com">kashishah2804@gmail.com</a></p><p><a href="https://linkedin.com/in/kashish-shah-2804">LinkedIn ↗</a> · <a href="https://github.com/KashS28">GitHub ↗</a> · <Link href="/resume">Résumé ↗</Link></p></main>}

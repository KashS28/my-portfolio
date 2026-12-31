'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
export default function SiteNav(){const path=usePathname(); const links=[['/','Home'],['/work','Work'],['/projects','Projects'],['/design','Design'],['/resume','Résumé'],['/contact','Contact']];return <nav className="w site-nav" aria-label="Main navigation">{links.map(([href,label])=><Link key={href} href={href} aria-current={(path===href || (path==='/harmonetics' && href==='/projects'))?'page':undefined}>{label}</Link>)}</nav>}

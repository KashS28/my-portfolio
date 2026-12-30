import type { Metadata } from 'next';
import SiteNav from '../components/SiteNav';
import './globals.css';
import './mockup.css';
export const metadata: Metadata={title:'Kashish Shah — Forward Deployed Engineer',description:'Kashish Shah builds applied AI systems and products. Explore experience, research, and design work.',metadataBase:new URL('https://kashish-shah.vercel.app')};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><a className="skip" href="#main-content">Skip to content</a><SiteNav/>{children}<footer className="w site-footer"><p><a href="mailto:kashishah2804@gmail.com">kashishah2804@gmail.com</a></p><p><a href="https://linkedin.com/in/kashish-shah-2804">LinkedIn</a> · <a href="https://github.com/KashS28">GitHub</a></p><p><a href="/resume">View résumé</a></p></footer></body></html>}

import { pageMetadata } from '../metadata';
import Image from 'next/image';
export const metadata = pageMetadata('Design', 'Website and graphic design work from Kashish Shah’s portfolio.', '/design');

const websites = [
  { name: 'Suco', url: 'https://www.suco.in/', image: null },
  { name: 'Trikuta Oils', url: 'https://kashayn2001.wixsite.com/trikuta-oils-jammu/home', image: '/portfolio/graphics/trikuta-1.png' },
  { name: 'Hattells', url: 'https://kashayn2001.wixsite.com/hattells', image: '/portfolio/graphics/banner-hattells.png' },
  { name: 'Momoz', url: 'https://blazonion.wixsite.com/my-site-7', image: '/portfolio/graphics/momoz-2.jpg' },
];
const graphics = [
  ['selective-pro-2.png', 'Selective Pro graphic'],
  ['flyer.png', 'Research Expo flyer'],
  ['2.png', 'Personal banner'],
];
export default function Design(){return <main id="main-content"><section className="design"><div className="w"><h1>Design</h1><p>Website and graphic work from my portfolio.</p><h2>Website designs</h2><p>Select a tile to visit the website.</p><div className="website-grid">{websites.map(site=><a className="website-tile" href={site.url} key={site.url} target="_blank" rel="noopener noreferrer" aria-label={`${site.name} — visit website (opens in a new tab)`}><div className="website-tile__art">{site.name === 'Suco' ? <div className="suco-mock" aria-hidden="true"><div className="suco-mock__bar"><strong>SUCO</strong><span>HOME &nbsp; ABOUT &nbsp; PRODUCTS &nbsp; CONTACT</span></div><p>EXPORTING<br/>QUALITY MEAT<br/>SINCE GENERATIONS</p><small>STYLIZED PREVIEW</small></div> : site.image ? <Image src={site.image} alt="" width={900} height={600} sizes="(max-width: 640px) 90vw, (max-width: 960px) 45vw, 30vw"/> : <span aria-hidden="true">{site.name}</span>}</div><div className="website-tile__caption"><strong>{site.name}</strong><span>Visit website ↗</span></div></a>)}</div><h2>Graphic design</h2><div className="gal">{graphics.map(([src,alt])=><Image key={src} src={'/portfolio/graphics/'+src} alt={alt} width={900} height={600} sizes="(max-width: 640px) 100vw, (max-width: 920px) 50vw, 290px" />)}</div></div></section></main>}

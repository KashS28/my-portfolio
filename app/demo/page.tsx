import { pageMetadata } from '../metadata';
export const metadata = pageMetadata('Fictional release check', 'A fictional product-copy review demonstrating a rule and a simulated AI judge.', '/demo');
import ReleaseCheck from '../../components/ReleaseCheck';
export default function Demo(){return <main className="w" id="main-content"><h1>Try a release check</h1><p>Watch fictional product copy pass through a rule and a simulated AI judge.</p><ReleaseCheck/></main>}

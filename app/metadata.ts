import type { Metadata } from 'next';

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title: `${title} — Kashish Shah`,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} — Kashish Shah`, description, url: path, siteName: 'Kashish Shah', type: 'website' },
    twitter: { card: 'summary', title: `${title} — Kashish Shah`, description },
  };
}

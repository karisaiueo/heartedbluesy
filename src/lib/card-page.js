import { notFound } from 'next/navigation';
import { getCardBySlug } from '@/lib/cards';

/**
 * Reads the card for a public route and renders the 404 page when it is
 * missing (or hidden by RLS because the visitor is not an admin).
 */
export async function loadCardPage(params) {
  const { slug } = await params;
  const card = await getCardBySlug(slug);

  if (!card) notFound();

  return card;
}

/**
 * Shared `generateMetadata` for every `/c/[slug]` route. Drafts are kept out
 * of search engines even though admins can preview them.
 */
export async function generateCardMetadata({ params }) {
  const { slug } = await params;
  const card = await getCardBySlug(slug);

  if (!card) {
    return { title: 'Card tidak ditemukan' };
  }

  return {
    title: card.title,
    description:
      card.description || `Website card “${card.title}” — dibuat dengan penuh cinta.`,
    robots: card.is_published ? undefined : { index: false, follow: false },
  };
}

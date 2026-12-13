import OpeningCard from '@/components/card/OpeningCard';
import { sectionHref } from '@/lib/card-content';
import { generateCardMetadata, loadCardPage } from '@/lib/card-page';

export const generateMetadata = generateCardMetadata;

export default async function CardOpeningPage({ params }) {
  const card = await loadCardPage(params);

  return (
    <OpeningCard
      content={card.content.opening}
      nextHref={sectionHref(card.slug, 'favoritePerson')}
    />
  );
}

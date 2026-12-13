import FavoritePersonCard from '@/components/card/FavoritePersonCard';
import { sectionHref } from '@/lib/card-content';
import { generateCardMetadata, loadCardPage } from '@/lib/card-page';

export const generateMetadata = generateCardMetadata;

export default async function CardFavoritePersonPage({ params }) {
  const card = await loadCardPage(params);

  return (
    <FavoritePersonCard
      content={card.content.favoritePerson}
      backHref={sectionHref(card.slug, 'opening')}
      nextHref={sectionHref(card.slug, 'letterhead')}
    />
  );
}

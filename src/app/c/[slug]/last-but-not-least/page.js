import LastButNotLeastCard from '@/components/card/LastButNotLeastCard';
import { sectionHref } from '@/lib/card-content';
import { generateCardMetadata, loadCardPage } from '@/lib/card-page';

export const generateMetadata = generateCardMetadata;

export default async function CardLastButNotLeastPage({ params }) {
  const card = await loadCardPage(params);

  return (
    <LastButNotLeastCard
      content={card.content.lastButNotLeast}
      continueHref={sectionHref(card.slug, 'ending')}
    />
  );
}

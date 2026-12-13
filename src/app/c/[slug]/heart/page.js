import EndingCard from '@/components/card/EndingCard';
import { sectionHref } from '@/lib/card-content';
import { generateCardMetadata, loadCardPage } from '@/lib/card-page';

export const generateMetadata = generateCardMetadata;

export default async function CardEndingPage({ params }) {
  const card = await loadCardPage(params);

  return (
    <EndingCard
      content={card.content.ending}
      backHref={sectionHref(card.slug, 'opening')}
    />
  );
}

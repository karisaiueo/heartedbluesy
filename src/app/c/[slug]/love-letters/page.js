import LoveLettersCard from '@/components/card/LoveLettersCard';
import { sectionHref } from '@/lib/card-content';
import { generateCardMetadata, loadCardPage } from '@/lib/card-page';

export const generateMetadata = generateCardMetadata;

export default async function CardLoveLettersPage({ params }) {
  const card = await loadCardPage(params);

  return (
    <LoveLettersCard
      content={card.content.loveLetters}
      continueHref={sectionHref(card.slug, 'letterhead')}
    />
  );
}

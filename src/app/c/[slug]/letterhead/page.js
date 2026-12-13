import GiftsCard from '@/components/card/GiftsCard';
import { sectionHref } from '@/lib/card-content';
import { generateCardMetadata, loadCardPage } from '@/lib/card-page';

export const generateMetadata = generateCardMetadata;

export default async function CardLetterheadPage({ params }) {
  const card = await loadCardPage(params);

  const links = card.content.letterhead.gifts.map((gift) => ({
    label: gift.label,
    href: sectionHref(card.slug, gift.target),
  }));

  return <GiftsCard content={card.content.letterhead} links={links} />;
}

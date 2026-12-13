import SnapShootCard from '@/components/card/SnapShootCard';
import { sectionHref } from '@/lib/card-content';
import { generateCardMetadata, loadCardPage } from '@/lib/card-page';

export const generateMetadata = generateCardMetadata;

export default async function CardSnapShootPage({ params }) {
  const card = await loadCardPage(params);

  return (
    <SnapShootCard
      content={card.content.snapShoot}
      continueHref={sectionHref(card.slug, 'letterhead')}
    />
  );
}

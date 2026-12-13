import GiftsCard from '@/components/card/GiftsCard';
import { DEFAULT_CONTENT } from '@/lib/card-content';

const DEMO_HREFS = {
  loveLetters: '/love-letters',
  snapShoot: '/snap-shoot',
  lastButNotLeast: '/last-but-not-least',
};

export default function Frame3() {
  const links = DEFAULT_CONTENT.letterhead.gifts.map((gift) => ({
    label: gift.label,
    href: DEMO_HREFS[gift.target] ?? '/',
  }));

  return <GiftsCard content={DEFAULT_CONTENT.letterhead} links={links} />;
}

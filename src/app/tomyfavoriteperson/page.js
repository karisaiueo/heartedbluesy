import FavoritePersonCard from '@/components/card/FavoritePersonCard';
import { DEFAULT_CONTENT } from '@/lib/card-content';

export default function Frame2() {
  return (
    <FavoritePersonCard
      content={DEFAULT_CONTENT.favoritePerson}
      backHref="/"
      nextHref="/letterhead"
    />
  );
}

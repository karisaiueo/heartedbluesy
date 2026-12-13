import OpeningCard from '@/components/card/OpeningCard';
import { DEFAULT_CONTENT } from '@/lib/card-content';

export default function Frame1() {
  return (
    <OpeningCard content={DEFAULT_CONTENT.opening} nextHref="/tomyfavoriteperson" />
  );
}

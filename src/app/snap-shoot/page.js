import SnapShootCard from '@/components/card/SnapShootCard';
import { DEFAULT_CONTENT } from '@/lib/card-content';

export default function SnapShoot() {
  return (
    <SnapShootCard content={DEFAULT_CONTENT.snapShoot} continueHref="/letterhead" />
  );
}

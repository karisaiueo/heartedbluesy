import LastButNotLeastCard from '@/components/card/LastButNotLeastCard';
import { DEFAULT_CONTENT } from '@/lib/card-content';

export default function LastButNotLeast() {
  return (
    <LastButNotLeastCard
      content={DEFAULT_CONTENT.lastButNotLeast}
      continueHref="/heart"
    />
  );
}

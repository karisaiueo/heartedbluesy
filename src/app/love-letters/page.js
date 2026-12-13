import LoveLettersCard from '@/components/card/LoveLettersCard';
import { DEFAULT_CONTENT } from '@/lib/card-content';

export default function LoveLetters() {
  return (
    <LoveLettersCard content={DEFAULT_CONTENT.loveLetters} continueHref="/letterhead" />
  );
}

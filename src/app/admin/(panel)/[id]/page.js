import { notFound } from 'next/navigation';
import CardEditor from '@/components/admin/CardEditor';
import { requireAdmin } from '@/lib/admin';
import { getCardById } from '@/lib/cards';

export const metadata = {
  title: 'Edit card — Admin Website Card',
  robots: { index: false, follow: false },
};

export default async function EditCardPage({ params }) {
  const { id } = await params;
  await requireAdmin();

  const card = await getCardById(id);

  if (!card) notFound();

  return <CardEditor card={card} />;
}

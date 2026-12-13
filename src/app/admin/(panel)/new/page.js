import Link from 'next/link';
import NewCardForm from '@/components/admin/NewCardForm';
import { requireAdmin } from '@/lib/admin';

export const metadata = {
  title: 'Buat card baru — Admin Website Card',
  robots: { index: false, follow: false },
};

export default async function NewCardPage() {
  await requireAdmin();

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-5">
      <div>
        <Link
          href="/admin"
          className="text-xs font-semibold text-[#2f313d]/50 transition hover:text-[#2f313d]"
        >
          ← Semua card
        </Link>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
          Buat card baru
        </h1>
        <p className="mt-1 text-sm leading-relaxed text-[#2f313d]/55">
          Isi judul dan tautannya. Setelah dibuat, semua halaman akan terisi
          contoh konten yang bisa kamu ubah satu per satu.
        </p>
      </div>

      <div className="rounded-2xl border border-black/10 bg-white p-5 shadow-sm sm:p-6">
        <NewCardForm />
      </div>
    </div>
  );
}

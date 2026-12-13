import Link from 'next/link';
import { requireAdmin } from '@/lib/admin';
import { listCards } from '@/lib/cards';

export const metadata = {
  title: 'Dashboard — Admin Website Card',
  robots: { index: false, follow: false },
};

const dateFormatter = new Intl.DateTimeFormat('id-ID', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
});

function StatusPill({ published }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
        published
          ? 'bg-emerald-50 text-emerald-700'
          : 'bg-amber-50 text-amber-700'
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          published ? 'bg-emerald-500' : 'bg-amber-500'
        }`}
      />
      {published ? 'Terbit' : 'Draft'}
    </span>
  );
}

export default async function AdminDashboardPage() {
  await requireAdmin();
  const cards = await listCards();

  const published = cards.filter((card) => card.is_published).length;
  const drafts = cards.length - published;

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2f313d]/40">
            Dashboard
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
            Website card kamu
          </h1>
          <p className="mt-1 text-sm text-[#2f313d]/55">
            Buat satu card, isi tiap bagian, lalu terbitkan tautannya.
          </p>
        </div>

        <Link
          href="/admin/new"
          className="rounded-xl bg-[#3d3f4d] px-4 py-2.5 text-sm font-semibold text-[#f6f4ef] shadow-sm transition hover:bg-[#2f313d]"
        >
          + Buat card baru
        </Link>
      </header>

      <div className="grid gap-3 sm:grid-cols-3">
        {[
          { label: 'Total card', value: cards.length },
          { label: 'Terbit', value: published },
          { label: 'Draft', value: drafts },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-black/10 bg-white p-4 shadow-sm"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-[#2f313d]/40">
              {stat.label}
            </p>
            <p className="mt-1 text-2xl font-semibold tracking-tight">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {cards.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-black/15 bg-white/60 px-6 py-16 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#3d3f4d] text-[#f6f4ef]">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
              <path d="M12 21s-7.5-4.7-9.6-9.1C.9 8.6 2.6 5 6.2 5c2 0 3.6 1.1 4.5 2.6h2.6C14.2 6.1 15.8 5 17.8 5c3.6 0 5.3 3.6 3.8 6.9C19.5 16.3 12 21 12 21z" />
            </svg>
          </span>
          <h2 className="text-lg font-semibold">Belum ada card</h2>
          <p className="max-w-sm text-sm text-[#2f313d]/55">
            Mulai dari satu card. Semua halaman sudah punya contoh isi, jadi
            kamu tinggal mengganti teks dan fotonya.
          </p>
          <Link
            href="/admin/new"
            className="mt-1 rounded-xl bg-[#3d3f4d] px-4 py-2 text-sm font-semibold text-[#f6f4ef] transition hover:bg-[#2f313d]"
          >
            Buat card pertama
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {cards.map((card) => (
            <article
              key={card.id}
              className="flex flex-col gap-3 rounded-2xl border border-black/10 bg-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="truncate text-base font-semibold tracking-tight">
                    {card.title}
                  </h2>
                  <p className="truncate font-mono text-xs text-[#2f313d]/45">
                    /c/{card.slug}
                  </p>
                </div>
                <StatusPill published={card.is_published} />
              </div>

              <p className="line-clamp-2 min-h-10 text-sm leading-relaxed text-[#2f313d]/55">
                {card.description || 'Belum ada deskripsi.'}
              </p>

              <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-black/5 pt-3">
                <span className="text-[11px] text-[#2f313d]/45">
                  Diperbarui {dateFormatter.format(new Date(card.updated_at))}
                </span>
                <div className="flex items-center gap-2">
                  <Link
                    href={`/c/${card.slug}`}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg border border-black/10 px-2.5 py-1.5 text-xs font-semibold text-[#2f313d] transition hover:border-black/25"
                  >
                    Preview
                  </Link>
                  <Link
                    href={`/admin/${card.id}`}
                    className="rounded-lg bg-[#3d3f4d] px-2.5 py-1.5 text-xs font-semibold text-[#f6f4ef] transition hover:bg-[#2f313d]"
                  >
                    Kelola
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

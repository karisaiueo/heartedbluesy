import Link from 'next/link';
import { requireAdmin } from '@/lib/admin';
import { signOutAction } from '@/app/admin/actions';

export const metadata = {
  title: 'Admin — Website Card',
  robots: { index: false, follow: false },
};

export default async function AdminPanelLayout({ children }) {
  const { user } = await requireAdmin();

  return (
    <div className="min-h-dvh bg-[#f4f1ea] text-[#2f313d]">
      <header className="sticky top-0 z-30 border-b border-black/10 bg-[#f4f1ea]/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link href="/admin" className="group flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#3d3f4d] text-[#f6f4ef] transition group-hover:bg-[#2f313d]">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                <path d="M12 21s-7.5-4.7-9.6-9.1C.9 8.6 2.6 5 6.2 5c2 0 3.6 1.1 4.5 2.6h2.6C14.2 6.1 15.8 5 17.8 5c3.6 0 5.3 3.6 3.8 6.9C19.5 16.3 12 21 12 21z" />
              </svg>
            </span>
            <span className="text-sm font-semibold tracking-tight">
              Website Card
              <span className="ml-1.5 font-normal text-[#2f313d]/40">/ Admin</span>
            </span>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <span className="hidden max-w-56 truncate text-xs text-[#2f313d]/50 sm:block">
              {user.email}
            </span>
            <Link
              href="/admin/reset-password"
              className="rounded-lg px-2 py-1.5 text-xs font-semibold text-[#2f313d]/60 transition hover:bg-black/5 hover:text-[#2f313d] sm:px-3"
            >
              Ubah password
            </Link>
            <Link
              href="/"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-black/10 bg-white px-3 py-1.5 text-xs font-semibold text-[#2f313d] transition hover:border-black/25"
            >
              Lihat situs
            </Link>
            <form action={signOutAction}>
              <button
                type="submit"
                className="rounded-lg px-3 py-1.5 text-xs font-semibold text-[#2f313d]/60 transition hover:bg-black/5 hover:text-[#2f313d]"
              >
                Keluar
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-6 sm:py-8">
        {children}
      </main>
    </div>
  );
}

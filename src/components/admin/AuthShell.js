import Link from 'next/link';

/**
 * Shared centered layout for the admin auth screens (login, forgot password,
 * choose a new password).
 */
export default function AuthShell({ title, description, children }) {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-[#3a3c4b] px-4 py-10">
      <div className="w-full max-w-sm">
        <div className="mb-6 text-center text-[#eeeae2]">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#eeeae2]/75">
            Website Card
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight">{title}</h1>
          {description ? (
            <p className="mt-2 text-sm leading-relaxed text-[#eeeae2]/75">
              {description}
            </p>
          ) : null}
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#f6f4ef] p-5 shadow-2xl shadow-black/30 sm:p-6">
          {children}
        </div>

        <p className="mt-5 text-center text-xs text-[#eeeae2]/70">
          <Link
            href="/"
            className="underline-offset-4 transition hover:text-[#eeeae2] hover:underline"
          >
            ← Kembali ke situs
          </Link>
        </p>
      </div>
    </main>
  );
}

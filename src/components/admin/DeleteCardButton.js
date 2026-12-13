'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { deleteCardAction } from '@/app/admin/actions';

export default function DeleteCardButton({ id, title }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function handleDelete() {
    const confirmed = window.confirm(
      `Hapus card “${title}”? Tindakan ini tidak bisa dibatalkan.`
    );

    if (!confirmed) return;

    setBusy(true);
    setError('');

    const result = await deleteCardAction(id);

    if (result?.error) {
      setBusy(false);
      setError(result.error);
      return;
    }

    router.push('/admin');
    router.refresh();
  }

  return (
    <div className="flex flex-col items-start gap-1 sm:items-end">
      <button
        type="button"
        onClick={handleDelete}
        disabled={busy}
        className="rounded-lg border border-red-300 bg-white px-3 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
      >
        {busy ? 'Menghapus…' : 'Hapus card'}
      </button>
      {error ? <span className="text-xs text-red-700">{error}</span> : null}
    </div>
  );
}

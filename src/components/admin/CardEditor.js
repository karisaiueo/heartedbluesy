'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { CARD_SLUG_PATTERN, SECTION_META, SECTION_PATHS } from '@/lib/card-content';
import { slugify } from '@/lib/slug';
import { saveCardAction } from '@/app/admin/actions';
import DeleteCardButton from './DeleteCardButton';
import SectionEditor from './SectionEditor';
import { Checkbox, Field, TextArea, TextInput } from './fields';

const TABS = [
  { key: 'general', label: 'Umum' },
  ...Object.entries(SECTION_META).map(([key, meta]) => ({ key, label: meta.label })),
];

function buildPayload({ title, slug, description, isPublished, content }) {
  return {
    title,
    slug: slugify(slug),
    description,
    isPublished,
    content,
  };
}

export default function CardEditor({ card }) {
  const [draft, setDraft] = useState({
    title: card.title,
    slug: card.slug,
    description: card.description ?? '',
    isPublished: card.is_published,
  });
  const [content, setContent] = useState(card.content);
  const [activeTab, setActiveTab] = useState('general');
  const [status, setStatus] = useState('saved');
  const [error, setError] = useState('');
  const [previewSlug, setPreviewSlug] = useState(card.slug);
  const [previewNonce, setPreviewNonce] = useState(0);

  const [lastSaved, setLastSaved] = useState(() =>
    JSON.stringify(
      buildPayload({
        title: card.title,
        slug: card.slug,
        description: card.description ?? '',
        isPublished: card.is_published,
        content: card.content,
      })
    )
  );
  const savingRef = useRef(false);
  const pendingRef = useRef(false);

  const payload = buildPayload({ ...draft, content });
  const snapshot = JSON.stringify(payload);
  const dirty = snapshot !== lastSaved;
  const slugValid = CARD_SLUG_PATTERN.test(payload.slug);
  const canSave = Boolean(draft.title.trim()) && slugValid;

  const setDraftField = (key, value) =>
    setDraft((prev) => ({ ...prev, [key]: value }));

  const persistRef = useRef(null);

  const persist = useCallback(
    async ({ silent = false } = {}) => {
      if (savingRef.current) {
        pendingRef.current = true;
        return;
      }

      const body = buildPayload({ ...draft, content });

      if (!body.title.trim()) {
        setError('Judul wajib diisi.');
        setStatus('error');
        return;
      }

      if (!CARD_SLUG_PATTERN.test(body.slug)) {
        setError('Slug harus 1–63 karakter: huruf kecil, angka, dan tanda hubung.');
        setStatus('error');
        return;
      }

      savingRef.current = true;
      setStatus('saving');
      if (!silent) setError('');

      try {
        const result = await saveCardAction(card.id, body);

        if (result?.error) {
          setError(result.error);
          setStatus('error');
          return;
        }

        setLastSaved(JSON.stringify(body));
        setPreviewSlug(result.card.slug);
        setPreviewNonce((value) => value + 1);
        setStatus('saved');
        setError('');

        if (result.card.slug !== draft.slug) {
          setDraft((prev) => ({ ...prev, slug: result.card.slug }));
        }
      } catch {
        setError('Gagal menyimpan. Periksa koneksi lalu coba lagi.');
        setStatus('error');
      } finally {
        savingRef.current = false;

        if (pendingRef.current) {
          pendingRef.current = false;
          void persistRef.current?.({ silent: true });
        }
      }
    },
    [card.id, content, draft]
  );

  useEffect(() => {
    persistRef.current = persist;
  }, [persist]);

  // Autosave a moment after the admin stops typing, so the preview always
  // shows the latest copy without an explicit save on every keystroke.
  useEffect(() => {
    if (!dirty || !canSave) return undefined;

    const timer = setTimeout(() => {
      void persist({ silent: true });
    }, 1200);

    return () => clearTimeout(timer);
  }, [snapshot, dirty, canSave, persist]);

  const sectionPath =
    activeTab === 'general' ? '' : SECTION_PATHS[activeTab] ?? '';
  const previewPath = `/c/${previewSlug}${sectionPath ? `/${sectionPath}` : ''}`;
  const previewSrc = `${previewPath}?v=${previewNonce}`;

  const statusLabel =
    status === 'saving'
      ? 'Menyimpan…'
      : status === 'error'
        ? 'Gagal menyimpan'
        : dirty
          ? 'Belum disimpan'
          : 'Tersimpan';

  const statusTone =
    status === 'saving'
      ? 'bg-amber-400'
      : status === 'error'
        ? 'bg-red-500'
        : dirty
          ? 'bg-amber-400'
          : 'bg-emerald-500';

  return (
    <div className="flex flex-col gap-5">
      <header className="flex flex-col gap-4 rounded-2xl border border-black/10 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <Link
              href="/admin"
              className="text-xs font-semibold text-[#2f313d]/50 transition hover:text-[#2f313d]"
            >
              ← Semua card
            </Link>
            <h1 className="truncate text-xl font-semibold tracking-tight text-[#2f313d] sm:text-2xl">
              {draft.title || 'Tanpa judul'}
            </h1>
            <p className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-[#2f313d]/55">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 font-medium ${
                  draft.isPublished
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'bg-amber-50 text-amber-700'
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    draft.isPublished ? 'bg-emerald-500' : 'bg-amber-500'
                  }`}
                />
                {draft.isPublished ? 'Terbit' : 'Draft'}
              </span>
              <span className="font-mono">/c/{payload.slug || '…'}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2f313d]/55">
              <span className={`h-1.5 w-1.5 rounded-full ${statusTone}`} />
              {statusLabel}
            </span>
            <Link
              href={previewPath}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-black/10 bg-white px-3 py-1.5 text-xs font-semibold text-[#2f313d] transition hover:border-black/25"
            >
              Buka
            </Link>
            <button
              type="button"
              onClick={() => void persist()}
              disabled={!canSave || status === 'saving'}
              className="rounded-lg bg-[#3d3f4d] px-4 py-1.5 text-xs font-semibold text-[#f6f4ef] transition hover:bg-[#2f313d] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Simpan
            </button>
          </div>
        </div>

        {error ? (
          <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
            {error}
          </p>
        ) : null}
      </header>

      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(340px,430px)]">
        <section className="min-w-0 rounded-2xl border border-black/10 bg-white shadow-sm">
          <nav className="flex gap-1 overflow-x-auto border-b border-black/10 p-2">
            {TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  activeTab === tab.key
                    ? 'bg-[#3d3f4d] text-[#f6f4ef]'
                    : 'text-[#2f313d]/60 hover:bg-black/5 hover:text-[#2f313d]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          <div className="flex flex-col gap-5 p-4 sm:p-5">
            {activeTab === 'general' ? (
              <>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Judul card" hint="Muncul di daftar admin dan tab browser.">
                    <TextInput
                      value={draft.title}
                      onChange={(value) => setDraftField('title', value)}
                      placeholder="Mensiversary"
                    />
                  </Field>

                  <Field
                    label="Slug / tautan"
                    hint={
                      slugValid
                        ? `Tautan publik: /c/${payload.slug}`
                        : 'Hanya huruf kecil, angka, dan tanda hubung.'
                    }
                  >
                    <TextInput
                      value={draft.slug}
                      onChange={(value) => setDraftField('slug', value)}
                      placeholder="mensiversary"
                    />
                  </Field>
                </div>

                <Field
                  label="Deskripsi"
                  hint="Dipakai untuk deskripsi tautan saat card dibagikan."
                >
                  <TextArea
                    rows={3}
                    value={draft.description}
                    onChange={(value) => setDraftField('description', value)}
                    placeholder="Hadiah kecil untuk orang favorit…"
                  />
                </Field>

                <div className="flex flex-col gap-3 rounded-xl border border-black/10 bg-[#faf8f3] p-3">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#2f313d]/70">
                    Publikasi
                  </p>
                  <Checkbox
                    checked={draft.isPublished}
                    onChange={(value) => setDraftField('isPublished', value)}
                    label="Terbitkan card — siapa pun dengan tautan bisa membuka"
                  />
                  <p className="text-xs leading-relaxed text-[#2f313d]/55">
                    Saat masih draft, card hanya bisa dibuka oleh admin yang
                    sedang login. Perubahan tersimpan otomatis setelah kamu
                    berhenti mengetik.
                  </p>
                </div>

                <dl className="grid grid-cols-2 gap-3 text-xs text-[#2f313d]/55">
                  <div>
                    <dt className="font-semibold text-[#2f313d]/45">Dibuat</dt>
                    <dd>{new Date(card.created_at).toLocaleString('id-ID')}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#2f313d]/45">Diperbarui</dt>
                    <dd>{new Date(card.updated_at).toLocaleString('id-ID')}</dd>
                  </div>
                </dl>
              </>
            ) : (
              <>
                <p className="rounded-lg bg-[#faf8f3] px-3 py-2 text-xs leading-relaxed text-[#2f313d]/60">
                  {SECTION_META[activeTab]?.hint}
                </p>
                <SectionEditor
                  sectionKey={activeTab}
                  value={content[activeTab]}
                  onChange={(next) =>
                    setContent((prev) => ({ ...prev, [activeTab]: next }))
                  }
                  cardId={card.id}
                />
              </>
            )}
          </div>
        </section>

        <aside className="flex min-w-0 flex-col gap-2 xl:sticky xl:top-24">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#2f313d]/60">
              Preview langsung
            </p>
            <span className="text-[11px] text-[#2f313d]/40">
              {SECTION_META[activeTab]?.label ?? 'Halaman pembuka'}
            </span>
          </div>
          <div className="overflow-hidden rounded-2xl border border-black/10 bg-[#e9e5dc] p-2 shadow-sm">
            <iframe
              key={previewSrc}
              src={previewSrc}
              title="Preview card"
              className="mx-auto block h-[680px] w-full max-w-[430px] rounded-xl bg-white"
            />
          </div>
          <p className="text-[11px] leading-relaxed text-[#2f313d]/45">
            Preview memakai data yang sudah tersimpan otomatis. Klik tab lain
            untuk melihat halaman berikutnya.
          </p>
        </aside>
      </div>

      <section className="flex flex-col gap-3 rounded-2xl border border-red-200 bg-red-50/40 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-red-800">Hapus card</p>
          <p className="text-xs text-red-700/70">
            Semua isi card akan hilang dan tautannya tidak bisa dibuka lagi.
          </p>
        </div>
        <DeleteCardButton id={card.id} title={draft.title || card.title} />
      </section>
    </div>
  );
}

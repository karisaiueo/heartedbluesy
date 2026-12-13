/* eslint-disable @next/next/no-img-element */
'use client';

import { useRef, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { inputClass } from './fields';

const BUCKET = 'card-media';
const MAX_BYTES = 10 * 1024 * 1024;
const ALLOWED_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/avif',
  'image/svg+xml',
];

function extensionFor(file) {
  const fromName = file.name?.split('.').pop()?.toLowerCase();
  if (fromName && /^[a-z0-9]{1,5}$/.test(fromName)) return fromName;

  const fromType = (file.type || '').split('/')[1] || 'jpg';
  return fromType === 'jpeg' ? 'jpg' : fromType;
}

function randomId() {
  return (
    globalThis.crypto?.randomUUID?.() ??
    `${Date.now()}-${Math.random().toString(16).slice(2)}`
  );
}

export default function ImageField({ label, hint, value, onChange, cardId }) {
  const fileRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  async function handleFile(file) {
    if (!file) return;
    setError('');

    if (!ALLOWED_TYPES.includes(file.type)) {
      setError('Format harus JPG, PNG, WEBP, GIF, AVIF, atau SVG.');
      return;
    }

    if (file.size > MAX_BYTES) {
      setError('Ukuran foto maksimal 10 MB.');
      return;
    }

    setUploading(true);

    try {
      const supabase = createClient();
      const path = `${cardId}/${randomId()}.${extensionFor(file)}`;

      const { error: uploadError } = await supabase.storage
        .from(BUCKET)
        .upload(path, file, {
          cacheControl: '31536000',
          contentType: file.type,
          upsert: false,
        });

      if (uploadError) throw uploadError;

      const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);
      onChange(data.publicUrl);
    } catch (uploadError) {
      setError(uploadError?.message || 'Gagal mengunggah foto. Coba lagi.');
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  }

  return (
    <div className="flex flex-col gap-2 rounded-xl border border-black/10 bg-[#faf8f3] p-3">
      <span className="text-xs font-semibold uppercase tracking-wide text-[#2f313d]/70">
        {label}
      </span>

      {value ? (
        <img
          src={value}
          alt=""
          className="h-32 w-full rounded-lg border border-black/10 bg-white object-cover"
        />
      ) : (
        <div className="flex h-24 items-center justify-center rounded-lg border border-dashed border-black/15 bg-white text-xs text-[#2f313d]/40">
          Belum ada foto
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={uploading}
          className="rounded-lg bg-[#3d3f4d] px-3 py-1.5 text-xs font-semibold text-[#f6f4ef] transition hover:bg-[#2f313d] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {uploading ? 'Mengunggah…' : 'Unggah foto'}
        </button>
        <input
          ref={fileRef}
          type="file"
          accept={ALLOWED_TYPES.join(',')}
          className="hidden"
          onChange={(event) => handleFile(event.target.files?.[0])}
        />
        <span className="text-[11px] text-[#2f313d]/45">maks 10 MB</span>
      </div>

      <input
        type="url"
        value={value ?? ''}
        onChange={(event) => onChange(event.target.value)}
        placeholder="atau tempel URL foto"
        className={`${inputClass} text-xs`}
      />

      {hint ? <span className="text-[11px] text-[#2f313d]/45">{hint}</span> : null}
      {error ? <span className="text-[11px] font-medium text-red-600">{error}</span> : null}
    </div>
  );
}

'use client';

import { useActionState, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createCardAction } from '@/app/admin/actions';
import { slugify } from '@/lib/slug';
import { Field, TextArea, TextInput } from './fields';

export default function NewCardForm() {
  const router = useRouter();
  const [state, formAction, pending] = useActionState(createCardAction, null);
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [slugTouched, setSlugTouched] = useState(false);

  useEffect(() => {
    if (state?.ok && state.id) {
      router.push(`/admin/${state.id}`);
    }
  }, [state, router]);

  const effectiveSlug = slugTouched ? slug : slugify(title);

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <Field label="Judul card" hint="Contoh: Mensiversary, Happy Birthday, Our Story.">
        <TextInput
          name="title"
          value={title}
          onChange={(value) => setTitle(value)}
          placeholder="Mensiversary"
          autoFocus
        />
      </Field>

      <Field
        label="Slug / tautan"
        hint={
          effectiveSlug
            ? `Card akan tersedia di /c/${slugify(effectiveSlug)}`
            : 'Otomatis dibuat dari judul. Bisa kamu ubah.'
        }
      >
        <TextInput
          name="slug"
          value={effectiveSlug}
          onChange={(value) => {
            setSlugTouched(true);
            setSlug(value);
          }}
          placeholder="mensiversary"
        />
      </Field>

      <Field label="Deskripsi" hint="Dipakai untuk deskripsi tautan saat card dibagikan.">
        <TextArea
          name="description"
          rows={3}
          value={description}
          onChange={(value) => setDescription(value)}
          placeholder="Hadiah kecil untuk orang favorit…"
        />
      </Field>

      {state?.error ? (
        <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
          {state.error}
        </p>
      ) : null}

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={pending}
          className="rounded-lg bg-[#3d3f4d] px-4 py-2 text-sm font-semibold text-[#f6f4ef] transition hover:bg-[#2f313d] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending ? 'Membuat…' : 'Buat card'}
        </button>
        <p className="text-xs text-[#2f313d]/50">
          Semua halaman akan langsung dibuat dengan contoh isi yang bisa kamu
          ubah.
        </p>
      </div>
    </form>
  );
}

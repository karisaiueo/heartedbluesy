'use client';

import Link from 'next/link';
import { useActionState } from 'react';
import { requestPasswordResetAction } from '@/app/admin/actions';
import { Field, TextInput } from './fields';

export default function ForgotPasswordForm() {
  const [state, formAction, pending] = useActionState(
    requestPasswordResetAction,
    null
  );

  if (state?.ok) {
    return (
      <div className="flex flex-col gap-4">
        <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs leading-relaxed text-emerald-800">
          Kalau <span className="font-semibold">{state.email}</span> terdaftar
          sebagai admin, tautan untuk membuat password baru sudah dikirim. Cek
          inbox dan folder spam. Tautan berlaku sekitar 1 jam.
        </p>
        <Link
          href="/admin/login"
          className="rounded-lg bg-[#3d3f4d] px-4 py-2.5 text-center text-sm font-semibold text-[#f6f4ef] transition hover:bg-[#2f313d]"
        >
          Kembali ke halaman masuk
        </Link>
      </div>
    );
  }

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <p className="text-sm leading-relaxed text-[#2f313d]/65">
        Masukkan email admin yang kamu pakai untuk masuk. Kami akan mengirim
        tautan untuk membuat password baru.
      </p>

      <Field label="Email">
        <TextInput
          name="email"
          type="email"
          autoComplete="email"
          placeholder="kamu@email.com"
          required
        />
      </Field>

      {state?.error ? (
        <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
          {state.error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="mt-1 rounded-lg bg-[#3d3f4d] px-4 py-2.5 text-sm font-semibold text-[#f6f4ef] transition hover:bg-[#2f313d] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending ? 'Mengirim…' : 'Kirim tautan reset'}
      </button>

      <p className="text-center text-xs text-[#2f313d]/60">
        Ingat password?{' '}
        <Link
          href="/admin/login"
          className="font-semibold text-[#2f313d] underline-offset-2 hover:underline"
        >
          Masuk di sini
        </Link>
      </p>
    </form>
  );
}

'use client';

import Link from 'next/link';
import { useActionState } from 'react';
import { signInAction, signUpAction } from '@/app/admin/actions';
import { Field, TextInput } from './fields';

export default function AuthForm({ mode, notice }) {
  const isSetup = mode === 'setup';
  const [state, formAction, pending] = useActionState(
    isSetup ? signUpAction : signInAction,
    null
  );

  return (
    <form action={formAction} className="flex flex-col gap-4">
      {notice ? (
        <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-800">
          {notice}
        </p>
      ) : null}

      {isSetup ? (
        <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs leading-relaxed text-emerald-800">
          Belum ada admin. Akun pertama yang kamu buat otomatis menjadi admin
          dan bisa mengelola semua card.
        </p>
      ) : null}

      <Field label="Email">
        <TextInput
          name="email"
          type="email"
          autoComplete="email"
          placeholder="kamu@email.com"
          required
        />
      </Field>

      <Field label="Password">
        <TextInput
          name="password"
          type="password"
          autoComplete={isSetup ? 'new-password' : 'current-password'}
          placeholder="Minimal 6 karakter"
          required
        />
      </Field>

      {isSetup ? (
        <Field label="Ulangi password">
          <TextInput
            name="confirm"
            type="password"
            autoComplete="new-password"
            placeholder="Ketik ulang password"
            required
          />
        </Field>
      ) : null}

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
        {pending
          ? 'Memproses…'
          : isSetup
            ? 'Buat akun admin'
            : 'Masuk ke dashboard'}
      </button>

      {!isSetup ? (
        <p className="text-center text-xs text-[#2f313d]/60">
          <Link
            href="/admin/forgot-password"
            className="font-semibold text-[#2f313d] underline-offset-2 hover:underline"
          >
            Lupa password?
          </Link>
        </p>
      ) : null}
    </form>
  );
}

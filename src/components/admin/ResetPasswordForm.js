'use client';

import Link from 'next/link';
import { useActionState } from 'react';
import { updatePasswordAction } from '@/app/admin/actions';
import { Field, TextInput } from './fields';

export default function ResetPasswordForm() {
  const [state, formAction, pending] = useActionState(updatePasswordAction, null);

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <Field label="Password baru" hint="Minimal 6 karakter.">
        <TextInput
          name="password"
          type="password"
          autoComplete="new-password"
          placeholder="Password baru"
          required
          autoFocus
        />
      </Field>

      <Field label="Ulangi password baru">
        <TextInput
          name="confirm"
          type="password"
          autoComplete="new-password"
          placeholder="Ketik ulang password baru"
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
        {pending ? 'Menyimpan…' : 'Simpan password baru'}
      </button>

      <p className="text-center text-xs text-[#2f313d]/60">
        <Link
          href="/admin"
          className="font-semibold text-[#2f313d] underline-offset-2 hover:underline"
        >
          Batal
        </Link>
      </p>
    </form>
  );
}

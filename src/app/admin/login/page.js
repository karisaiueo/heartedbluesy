import { redirect } from 'next/navigation';
import AuthForm from '@/components/admin/AuthForm';
import AuthShell from '@/components/admin/AuthShell';
import { createClient } from '@/lib/supabase/server';

export const metadata = {
  title: 'Masuk — Admin Website Card',
  robots: { index: false, follow: false },
};

const NOTICES = {
  'not-admin':
    'Akun ini tidak punya akses admin. Masuk memakai akun admin yang sudah terdaftar.',
  'recovery-link-invalid':
    'Tautan reset password tidak valid atau sudah kedaluwarsa. Minta tautan baru lewat “Lupa password?”.',
};

export default async function AdminLoginPage({ searchParams }) {
  const params = await searchParams;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    const { data: isAdmin } = await supabase.rpc('is_admin');
    if (isAdmin) redirect('/admin');
  }

  const { data: hasAdmin, error: hasAdminError } = await supabase.rpc('has_admin');
  const isSetup = hasAdminError ? false : !hasAdmin;

  const noticeKey = typeof params.error === 'string' ? params.error : '';
  const notice = NOTICES[noticeKey] ?? null;

  return (
    <AuthShell
      title={isSetup ? 'Buat admin pertama' : 'Masuk sebagai admin'}
      description={
        isSetup
          ? 'Satu akun ini cukup untuk membuat dan mengatur semua website card.'
          : 'Dashboard hanya bisa dibuka oleh akun admin.'
      }
    >
      <AuthForm mode={isSetup ? 'setup' : 'login'} notice={notice} />
    </AuthShell>
  );
}

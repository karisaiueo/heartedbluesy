import { redirect } from 'next/navigation';
import AuthShell from '@/components/admin/AuthShell';
import ResetPasswordForm from '@/components/admin/ResetPasswordForm';
import { createClient } from '@/lib/supabase/server';

export const metadata = {
  title: 'Password baru — Admin Website Card',
  robots: { index: false, follow: false },
};

export default async function ResetPasswordPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/admin/login?error=recovery-link-invalid');
  }

  return (
    <AuthShell
      title="Buat password baru"
      description={`Masukkan password baru untuk akun ${user.email}.`}
    >
      <ResetPasswordForm />
    </AuthShell>
  );
}

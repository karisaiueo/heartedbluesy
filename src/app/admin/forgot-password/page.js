import { redirect } from 'next/navigation';
import AuthShell from '@/components/admin/AuthShell';
import ForgotPasswordForm from '@/components/admin/ForgotPasswordForm';
import { getAdminSession } from '@/lib/admin';

export const metadata = {
  title: 'Lupa password — Admin Website Card',
  robots: { index: false, follow: false },
};

export default async function ForgotPasswordPage() {
  const { isAdmin } = await getAdminSession();

  // A logged-in admin can change the password straight from the reset screen;
  // no need to request an email.
  if (isAdmin) redirect('/admin');

  return (
    <AuthShell
      title="Lupa password"
      description="Kami akan mengirim tautan untuk membuat password baru ke email admin kamu."
    >
      <ForgotPasswordForm />
    </AuthShell>
  );
}

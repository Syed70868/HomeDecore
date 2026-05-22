import type { Metadata } from 'next';
import { AdminAuthProvider } from '@/lib/contexts/AdminAuthContext';
import { AdminLayout } from '@/components/admin/AdminLayout';

export const metadata: Metadata = {
  title: 'Admin Panel | Zee Collection',
  description: 'Secure administrator dashboard',
};

export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AdminAuthProvider>
      <AdminLayout>{children}</AdminLayout>
    </AdminAuthProvider>
  );
}

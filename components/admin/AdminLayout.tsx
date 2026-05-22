'use client';

import { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { useAdminAuth } from '@/lib/contexts/AdminAuthContext';
import { AdminSidebar, AdminSidebarMobile } from './AdminSidebar';
import { Spinner } from '@/components/ui/spinner';

interface AdminLayoutProps {
  children: ReactNode;
}

export function AdminLayout({ children }: AdminLayoutProps) {
  const { isLoading } = useAdminAuth();
  const pathname = usePathname();

  // Don't show sidebar on login page
  if (pathname === '/admin-agay/login') {
    return children;
  }

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-slate-950">
      {/* Desktop Sidebar */}
      <aside className="hidden w-56 lg:block">
        <div className="sticky top-0 h-screen overflow-y-auto">
          <AdminSidebar />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1">
        {/* Mobile Header */}
        <div className="sticky top-0 z-40 flex items-center gap-4 border-b border-slate-700 bg-slate-900 px-4 py-3 lg:hidden">
          <AdminSidebarMobile />
          <h1 className="text-lg font-semibold text-white">Admin Panel</h1>
        </div>

        {/* Page Content */}
        <div className="p-4 md:p-6 lg:p-8">{children}</div>
      </main>
    </div>
  );
}

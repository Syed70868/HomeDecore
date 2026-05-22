'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAdminAuth } from '@/lib/contexts/AdminAuthContext';
import { Button } from '@/components/ui/button';
import {
  LayoutDashboard,
  Users,
  Package,
  HelpCircle,
  Wand2,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface AdminSidebarProps {
  onClose?: () => void;
}

export function AdminSidebar({ onClose }: AdminSidebarProps) {
  const { user, logout } = useAdminAuth();
  const pathname = usePathname();
  const router = useRouter();

  const menuItems = [
    {
      href: '/admin-agay',
      label: 'Dashboard',
      icon: LayoutDashboard,
      requiredRoles: ['superadmin', 'admin', 'manager'],
    },
    {
      href: '/admin-agay/users',
      label: 'Users',
      icon: Users,
      requiredRoles: ['superadmin', 'admin'],
    },
    {
      href: '/admin-agay/products',
      label: 'Products',
      icon: Package,
      requiredRoles: ['superadmin', 'admin'],
    },
    {
      href: '/admin-agay/inquiries',
      label: 'Inquiries',
      icon: HelpCircle,
      requiredRoles: ['superadmin', 'admin', 'manager'],
    },
    {
      href: '/admin-agay/customizations',
      label: 'Customizations',
      icon: Wand2,
      requiredRoles: ['superadmin', 'admin', 'manager'],
    },
  ];

  const handleLogout = async () => {
    await logout();
  };

  return (
    <div className="flex flex-col gap-4 border-r border-slate-700 bg-slate-900 p-4">
      {/* Header */}
      <div className="mb-4 pb-4 border-b border-slate-700">
        <h2 className="text-lg font-bold text-white">Admin Panel</h2>
        <p className="text-sm text-slate-400">{user?.role}</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            pathname === item.href || pathname.startsWith(item.href + '/');
          const hasAccess = item.requiredRoles.includes(user?.role || '');

          if (!hasAccess) return null;

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={cn(
                'flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-300 hover:bg-slate-800',
              )}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* User Info & Logout */}
      <div className="space-y-2 border-t border-slate-700 pt-4">
        <div className="px-3 py-2">
          <p className="text-xs text-slate-400">Logged in as</p>
          <p className="text-sm font-medium text-white">
            {user?.firstName} {user?.lastName}
          </p>
        </div>
        <Button
          onClick={handleLogout}
          variant="ghost"
          className="w-full justify-start text-slate-300 hover:bg-slate-800 hover:text-red-400"
        >
          <LogOut className="mr-2 h-4 w-4" />
          Logout
        </Button>
      </div>
    </div>
  );
}

export function AdminSidebarMobile() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden"
      >
        {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </Button>

      {isOpen && (
        <div className="absolute top-14 left-0 right-0 z-40 lg:hidden">
          <AdminSidebar onClose={() => setIsOpen(false)} />
        </div>
      )}
    </>
  );
}

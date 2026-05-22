'use client';

import { useEffect, useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';
import { Spinner } from '@/components/ui/spinner';
import {
  Users,
  Package,
  HelpCircle,
  Wand2,
  TrendingUp,
  AlertCircle,
} from 'lucide-react';
import Link from 'next/link';

interface DashboardStats {
  totalUsers: number;
  totalProducts: number;
  totalInquiries: number;
  totalCustomizations: number;
  pendingInquiries: number;
  pendingCustomizations: number;
}

interface ActivityItem {
  id: string;
  type: 'inquiry' | 'customization';
  userName: string;
  userEmail: string;
  status: string;
  createdAt: string;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [activity, setActivity] = useState<ActivityItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await fetch('/api/admin/dashboard');
        if (!res.ok) {
          throw new Error('Failed to fetch dashboard data');
        }
        const data = await res.json();
        setStats(data.stats);
        setActivity(
          [
            ...(data.recentActivity?.inquiries || []),
            ...(data.recentActivity?.customizations || []),
          ]
            .sort(
              (a: any, b: any) =>
                new Date(b.createdAt).getTime() -
                new Date(a.createdAt).getTime(),
            )
            .slice(0, 10),
        );
      } catch (err) {
        setError(
          err instanceof Error ? err.message : 'Failed to load dashboard',
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }

  const StatCard = ({
    title,
    value,
    icon: Icon,
    href,
  }: {
    title: string;
    value: number | string;
    icon: React.ReactNode;
    href?: string;
  }) => {
    const content = (
      <Card className="border-slate-700 bg-slate-800">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-slate-200">
            {title}
          </CardTitle>
          <div className="text-blue-400">{Icon}</div>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-white">
            {isLoading ? <Skeleton className="h-8 w-16" /> : value}
          </div>
        </CardContent>
      </Card>
    );

    if (href) {
      return <Link href={href}>{content}</Link>;
    }
    return content;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Dashboard</h1>
        <p className="mt-2 text-slate-400">
          Welcome to the Zee Collection admin panel
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Users"
          value={stats?.totalUsers ?? 0}
          icon={<Users className="h-4 w-4" />}
          href="/admin-agay/users"
        />
        <StatCard
          title="Total Products"
          value={stats?.totalProducts ?? 0}
          icon={<Package className="h-4 w-4" />}
          href="/admin-agay/products"
        />
        <StatCard
          title="Total Inquiries"
          value={stats?.totalInquiries ?? 0}
          icon={<HelpCircle className="h-4 w-4" />}
          href="/admin-agay/inquiries"
        />
        <StatCard
          title="Total Customizations"
          value={stats?.totalCustomizations ?? 0}
          icon={<Wand2 className="h-4 w-4" />}
          href="/admin-agay/customizations"
        />
      </div>

      {/* Alerts */}
      {(stats?.pendingInquiries || 0) > 0 && (
        <Alert className="border-amber-600 bg-amber-950">
          <AlertCircle className="h-4 w-4 text-amber-400" />
          <AlertDescription className="text-amber-200">
            <strong>{stats?.pendingInquiries} pending inquiries</strong>{' '}
            awaiting response
          </AlertDescription>
        </Alert>
      )}

      {(stats?.pendingCustomizations || 0) > 0 && (
        <Alert className="border-blue-600 bg-blue-950">
          <AlertCircle className="h-4 w-4 text-blue-400" />
          <AlertDescription className="text-blue-200">
            <strong>
              {stats?.pendingCustomizations} pending customizations
            </strong>{' '}
            awaiting review
          </AlertDescription>
        </Alert>
      )}

      {/* Recent Activity */}
      <Card className="border-slate-700 bg-slate-800">
        <CardHeader>
          <CardTitle className="text-white">Recent Activity</CardTitle>
          <CardDescription>
            Latest inquiries and customization requests
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-2">
              {[...Array(5)].map((_, i) => (
                <Skeleton key={i} className="h-12 w-full" />
              ))}
            </div>
          ) : activity.length === 0 ? (
            <p className="text-sm text-slate-400">No recent activity</p>
          ) : (
            <div className="space-y-3">
              {activity.map((item) => (
                <Link
                  key={item.id}
                  href={
                    item.type === 'inquiry'
                      ? `/admin-agay/inquiries/${item.id}`
                      : `/admin-agay/customizations/${item.id}`
                  }
                  className="block rounded-lg border border-slate-700 p-3 transition hover:bg-slate-700"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-white">
                        {item.userName}
                      </p>
                      <p className="text-xs text-slate-400">{item.userEmail}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-semibold">
                        {item.type === 'inquiry' ? (
                          <HelpCircle className="h-4 w-4 text-blue-400" />
                        ) : (
                          <Wand2 className="h-4 w-4 text-purple-400" />
                        )}
                      </span>
                      <span
                        className={`text-xs font-medium px-2 py-1 rounded ${
                          item.status === 'pending'
                            ? 'bg-amber-900 text-amber-200'
                            : item.status === 'completed'
                              ? 'bg-green-900 text-green-200'
                              : 'bg-slate-700 text-slate-200'
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

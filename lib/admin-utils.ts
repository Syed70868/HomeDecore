import { NextRequest, NextResponse } from 'next/server';
import { verifyToken, getSession } from '@/lib/auth';

export type AdminRole = 'superadmin' | 'admin' | 'manager';

/**
 * Middleware to protect admin routes
 * Ensures user is authenticated and has admin access
 */
export async function adminAuthMiddleware(
  request: NextRequest,
  requiredRole?: AdminRole,
) {
  try {
    const session = await getSession();

    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized: No session found' },
        { status: 401 },
      );
    }

    const isAdmin = ['superadmin', 'admin', 'manager'].includes(session.role);
    if (!isAdmin) {
      return NextResponse.json(
        { error: 'Forbidden: Admin access required' },
        { status: 403 },
      );
    }

    // Check specific role requirement
    if (requiredRole) {
      const roleHierarchy = {
        manager: 3,
        admin: 2,
        superadmin: 1,
      };

      if (
        roleHierarchy[session.role as AdminRole] > roleHierarchy[requiredRole]
      ) {
        return NextResponse.json(
          { error: `Forbidden: ${requiredRole} role required` },
          { status: 403 },
        );
      }
    }

    return null; // Authorized
  } catch (error) {
    console.error('Admin auth middleware error:', error);
    return NextResponse.json(
      { error: 'Authentication failed' },
      { status: 500 },
    );
  }
}

/**
 * Check if user has required admin role
 */
export function hasAdminRole(role: string, requiredRole?: AdminRole): boolean {
  const roleHierarchy = {
    manager: 3,
    admin: 2,
    superadmin: 1,
  };

  if (!['superadmin', 'admin', 'manager'].includes(role)) {
    return false;
  }

  if (!requiredRole) {
    return true;
  }

  return roleHierarchy[role as AdminRole] <= roleHierarchy[requiredRole];
}

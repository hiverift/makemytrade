import React, { createContext, useContext, useState, useEffect } from 'react';

export type AdminRole = 
  | 'super-admin'
  | 'finance-manager' 
  | 'course-manager'
  | 'affiliate-manager'
  | 'affiliate-data-manager'
  | 'support-team'
  | 'compliance-officer';

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  permissions: string[];
  avatar?: string;
  lastLogin?: Date;
  isActive: boolean;
  department?: string;
  joinDate?: string;
}

interface AdminContextType {
  adminUser: AdminUser | null;
  isAdminLoggedIn: boolean;
  adminLogin: (email: string, password: string) => Promise<boolean>;
  adminLogout: () => void;
  hasPermission: (permission: string) => boolean;
  hasRole: (role: AdminRole) => boolean;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);

  // Load admin user from localStorage on mount
  useEffect(() => {
    const savedAdmin = localStorage.getItem('makemytrade_admin');
    if (savedAdmin) {
      try {
        const admin = JSON.parse(savedAdmin);
        // Convert lastLogin string back to Date if it exists
        if (admin.lastLogin) {
          admin.lastLogin = new Date(admin.lastLogin);
        }
        setAdminUser(admin);
        setIsAdminLoggedIn(true);
      } catch (error) {
        console.error('Error loading admin from localStorage:', error);
        localStorage.removeItem('makemytrade_admin');
      }
    }
  }, []);

  const adminLogin = async (email: string, password: string): Promise<boolean> => {
    try {
      // Demo admin accounts with comprehensive role definitions
      const demoAdmins: AdminUser[] = [
        {
          id: 'admin_001',
          name: 'John Anderson',
          email: 'admin@makemytrade.com',
          role: 'super-admin',
          permissions: ['*'], // All permissions
          avatar: '',
          lastLogin: new Date(),
          isActive: true,
          department: 'Executive',
          joinDate: '2023-01-15'
        },
        {
          id: 'admin_002',
          name: 'Sarah Finance',
          email: 'finance@makemytrade.com',
          role: 'finance-manager',
          permissions: [
            'finance.view', 'finance.manage', 'finance.reports', 
            'users.view', 'trading.view', 'affiliate.payouts'
          ],
          isActive: true,
          department: 'Finance',
          joinDate: '2023-02-20'
        },
        {
          id: 'admin_003',
          name: 'Mike Course',
          email: 'courses@makemytrade.com',
          role: 'course-manager',
          permissions: [
            'academy.view', 'academy.manage', 'academy.reports',
            'users.view', 'content.create', 'content.edit'
          ],
          isActive: true,
          department: 'Education',
          joinDate: '2023-03-10'
        },
        {
          id: 'admin_004',
          name: 'Lisa Affiliate',
          email: 'affiliate@makemytrade.com',
          role: 'affiliate-manager',
          permissions: [
            'affiliate.view', 'affiliate.manage', 'affiliate.payouts',
            'promotions.manage', 'campaigns.create', 'reports.affiliate'
          ],
          isActive: true,
          department: 'Marketing',
          joinDate: '2023-04-05'
        },
        {
          id: 'admin_005',
          name: 'David Data',
          email: 'data@makemytrade.com',
          role: 'affiliate-data-manager',
          permissions: [
            'affiliate.view', 'affiliate.data', 'affiliate.reports',
            'analytics.view', 'exports.create'
          ],
          isActive: true,
          department: 'Analytics',
          joinDate: '2023-05-12'
        },
        {
          id: 'admin_006',
          name: 'Emma Support',
          email: 'support@makemytrade.com',
          role: 'support-team',
          permissions: [
            'users.view', 'tickets.manage', 'chat.access',
            'faq.manage', 'support.reports'
          ],
          isActive: true,
          department: 'Customer Service',
          joinDate: '2023-06-18'
        },
        {
          id: 'admin_007',
          name: 'Robert Compliance',
          email: 'compliance@makemytrade.com',
          role: 'compliance-officer',
          permissions: [
            'kyc.view', 'kyc.manage', 'aml.monitor',
            'compliance.reports', 'security.audit', 'users.verify'
          ],
          isActive: true,
          department: 'Compliance',
          joinDate: '2023-07-22'
        }
      ];

      // Simple login validation - no 2FA required
      const admin = demoAdmins.find(a => a.email === email);
      
      if (admin && (password === 'admin123' || password === 'demo123')) {
        admin.lastLogin = new Date();
        setAdminUser(admin);
        setIsAdminLoggedIn(true);
        localStorage.setItem('makemytrade_admin', JSON.stringify(admin));
        return true;
      }
      
      return false;
    } catch (error) {
      console.error('Admin login error:', error);
      return false;
    }
  };

  const adminLogout = () => {
    setAdminUser(null);
    setIsAdminLoggedIn(false);
    localStorage.removeItem('makemytrade_admin');
  };

  const hasPermission = (permission: string): boolean => {
    if (!adminUser) return false;
    if (adminUser.permissions.includes('*')) return true;
    return adminUser.permissions.includes(permission);
  };

  const hasRole = (role: AdminRole): boolean => {
    return adminUser?.role === role;
  };

  return (
    <AdminContext.Provider value={{
      adminUser,
      isAdminLoggedIn,
      adminLogin,
      adminLogout,
      hasPermission,
      hasRole
    }}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const context = useContext(AdminContext);
  if (context === undefined) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
}
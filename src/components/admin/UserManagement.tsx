import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Switch } from "../ui/switch";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Checkbox } from "../ui/checkbox";
import { 
  Users, 
  UserPlus, 
  Search, 
  Filter, 
  MoreVertical, 
  Edit3, 
  Trash2, 
  Shield, 
  Eye,
  UserCheck,
  UserX,
  Download,
  Upload,
  Mail,
  Phone,
  Calendar,
  MapPin,
  AlertTriangle
} from "lucide-react";
import { useAdmin, AdminRole } from "../AdminContext";
import { toast } from "sonner@2.0.3";

interface User {
  id: string;
  name: string;
  email: string;
  role: 'master' | 'copier' | 'student' | 'affiliate' | 'staff';
  adminRole?: AdminRole;
  status: 'active' | 'inactive' | 'pending' | 'suspended';
  joinDate: string;
  lastLogin?: string;
  tradingAccounts: number;
  totalVolume?: number;
  kycStatus: 'verified' | 'pending' | 'rejected' | 'not-submitted';
  country: string;
  phone?: string;
  avatar?: string;
}

const permissions = [
  { id: 'users.view', label: 'View Users', category: 'User Management' },
  { id: 'users.manage', label: 'Manage Users', category: 'User Management' },
  { id: 'users.delete', label: 'Delete Users', category: 'User Management' },
  { id: 'finance.view', label: 'View Finance', category: 'Finance' },
  { id: 'finance.manage', label: 'Manage Finance', category: 'Finance' },
  { id: 'trading.view', label: 'View Trading', category: 'Trading' },
  { id: 'trading.manage', label: 'Manage Trading', category: 'Trading' },
  { id: 'academy.view', label: 'View Academy', category: 'Academy' },
  { id: 'academy.manage', label: 'Manage Academy', category: 'Academy' },
  { id: 'affiliate.view', label: 'View Affiliates', category: 'Affiliate' },
  { id: 'affiliate.manage', label: 'Manage Affiliates', category: 'Affiliate' },
  { id: 'affiliate.data', label: 'Affiliate Data Access', category: 'Affiliate' },
  { id: 'reports.view', label: 'View Reports', category: 'Reports' },
  { id: 'reports.finance', label: 'Finance Reports', category: 'Reports' },
  { id: 'reports.affiliate', label: 'Affiliate Reports', category: 'Reports' },
  { id: 'security.view', label: 'View Security', category: 'Security' },
  { id: 'security.manage', label: 'Manage Security', category: 'Security' }
];

export function UserManagement() {
  const { hasPermission } = useAdmin();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [roleFilter, setRoleFilter] = useState('all');
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showUserDialog, setShowUserDialog] = useState(false);

  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    role: 'copier' as User['role'],
    adminRole: '' as AdminRole | '',
    permissions: [] as string[],
    country: '',
    phone: ''
  });

  // Mock user data
  const users: User[] = [
    {
      id: 'usr_001',
      name: 'John Smith',
      email: 'john.smith@email.com',
      role: 'master',
      status: 'active',
      joinDate: '2024-01-15',
      lastLogin: '2024-01-26',
      tradingAccounts: 3,
      totalVolume: 125000,
      kycStatus: 'verified',
      country: 'United States',
      phone: '+1-555-0123'
    },
    {
      id: 'usr_002',
      name: 'Sarah Johnson',
      email: 'sarah.j@email.com',
      role: 'copier',
      status: 'active',
      joinDate: '2024-01-20',
      lastLogin: '2024-01-26',
      tradingAccounts: 1,
      totalVolume: 15000,
      kycStatus: 'verified',
      country: 'Canada'
    },
    {
      id: 'usr_003',
      name: 'Mike Data Manager',
      email: 'data@makemytrade.com',
      role: 'staff',
      adminRole: 'affiliate-data-manager',
      status: 'active',
      joinDate: '2024-01-10',
      lastLogin: '2024-01-26',
      tradingAccounts: 0,
      kycStatus: 'verified',
      country: 'United Kingdom'
    },
    {
      id: 'usr_004',
      name: 'Emily Wilson',
      email: 'emily.w@email.com',
      role: 'student',
      status: 'pending',
      joinDate: '2024-01-25',
      tradingAccounts: 0,
      kycStatus: 'pending',
      country: 'Australia'
    },
    {
      id: 'usr_005',
      name: 'David Rodriguez',
      email: 'david.r@email.com',
      role: 'affiliate',
      status: 'active',
      joinDate: '2024-01-12',
      lastLogin: '2024-01-25',
      tradingAccounts: 0,
      kycStatus: 'verified',
      country: 'Spain'
    }
  ];

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || user.status === statusFilter;
    const matchesRole = roleFilter === 'all' || user.role === roleFilter;
    
    return matchesSearch && matchesStatus && matchesRole;
  });

  const handleCreateUser = () => {
    if (!newUser.name || !newUser.email) {
      toast.error('Please fill in all required fields');
      return;
    }

    // Simulate API call
    toast.success('User created successfully');
    setShowCreateDialog(false);
    setNewUser({
      name: '',
      email: '',
      role: 'copier',
      adminRole: '',
      permissions: [],
      country: '',
      phone: ''
    });
  };

  const getStatusBadgeColor = (status: User['status']) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'inactive': return 'bg-gray-100 text-gray-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'suspended': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getKycStatusColor = (status: User['kycStatus']) => {
    switch (status) {
      case 'verified': return 'text-green-600';
      case 'pending': return 'text-yellow-600';
      case 'rejected': return 'text-red-600';
      case 'not-submitted': return 'text-gray-600';
      default: return 'text-gray-600';
    }
  };

  const getRoleColor = (role: User['role']) => {
    switch (role) {
      case 'master': return 'bg-brand-blue text-white';
      case 'copier': return 'bg-brand-orange text-white';
      case 'student': return 'bg-purple-100 text-purple-800';
      case 'affiliate': return 'bg-green-100 text-green-800';
      case 'staff': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const userStats = [
    { label: 'Total Users', value: users.length, icon: Users },
    { label: 'Active Users', value: users.filter(u => u.status === 'active').length, icon: UserCheck },
    { label: 'Pending KYC', value: users.filter(u => u.kycStatus === 'pending').length, icon: AlertTriangle },
    { label: 'Masters', value: users.filter(u => u.role === 'master').length, icon: Shield }
  ];

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {userStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">{stat.label}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                  </div>
                  <Icon size={24} className="text-brand-blue" />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* User Management Interface */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>User Management</CardTitle>
              <CardDescription>Manage user accounts, roles, and permissions</CardDescription>
            </div>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm">
                <Download size={16} className="mr-2" />
                Export
              </Button>
              {hasPermission('users.manage') && (
                <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
                  <DialogTrigger asChild>
                    <Button className="bg-brand-blue hover:bg-brand-blue/90">
                      <UserPlus size={16} className="mr-2" />
                      Add User
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle>Create New User</DialogTitle>
                      <DialogDescription>
                        Add a new user to the platform with appropriate role and permissions.
                      </DialogDescription>
                    </DialogHeader>
                    
                    <div className="grid grid-cols-2 gap-4 py-4">
                      <div>
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          value={newUser.name}
                          onChange={(e) => setNewUser({...newUser, name: e.target.value})}
                          placeholder="Enter full name"
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={newUser.email}
                          onChange={(e) => setNewUser({...newUser, email: e.target.value})}
                          placeholder="Enter email address"
                        />
                      </div>
                      <div>
                        <Label htmlFor="role">User Role</Label>
                        <Select value={newUser.role} onValueChange={(value) => setNewUser({...newUser, role: value as User['role']})}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="copier">Copier</SelectItem>
                            <SelectItem value="master">Master Trader</SelectItem>
                            <SelectItem value="student">Student</SelectItem>
                            <SelectItem value="affiliate">Affiliate Partner</SelectItem>
                            <SelectItem value="staff">Staff Member</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      {newUser.role === 'staff' && (
                        <div>
                          <Label htmlFor="adminRole">Admin Role</Label>
                          <Select value={newUser.adminRole} onValueChange={(value) => setNewUser({...newUser, adminRole: value as AdminRole})}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select admin role" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="finance-manager">Finance Manager</SelectItem>
                              <SelectItem value="course-manager">Course Manager</SelectItem>
                              <SelectItem value="affiliate-manager">Affiliate Manager</SelectItem>
                              <SelectItem value="affiliate-data-manager">Affiliate Data Manager</SelectItem>
                              <SelectItem value="support-team">Support Team</SelectItem>
                              <SelectItem value="compliance-officer">Compliance Officer</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      )}
                      <div>
                        <Label htmlFor="country">Country</Label>
                        <Input
                          id="country"
                          value={newUser.country}
                          onChange={(e) => setNewUser({...newUser, country: e.target.value})}
                          placeholder="Enter country"
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          value={newUser.phone}
                          onChange={(e) => setNewUser({...newUser, phone: e.target.value})}
                          placeholder="Enter phone number"
                        />
                      </div>
                    </div>

                    {newUser.role === 'staff' && newUser.adminRole && (
                      <div>
                        <Label>Permissions</Label>
                        <div className="grid grid-cols-2 gap-4 mt-2 max-h-48 overflow-y-auto border rounded p-4">
                          {Object.entries(
                            permissions.reduce((acc, perm) => {
                              if (!acc[perm.category]) acc[perm.category] = [];
                              acc[perm.category].push(perm);
                              return acc;
                            }, {} as Record<string, typeof permissions>)
                          ).map(([category, perms]) => (
                            <div key={category}>
                              <h4 className="font-medium text-sm mb-2">{category}</h4>
                              <div className="space-y-2">
                                {perms.map((perm) => (
                                  <div key={perm.id} className="flex items-center space-x-2">
                                    <Checkbox
                                      id={perm.id}
                                      checked={newUser.permissions.includes(perm.id)}
                                      onCheckedChange={(checked) => {
                                        if (checked) {
                                          setNewUser({
                                            ...newUser,
                                            permissions: [...newUser.permissions, perm.id]
                                          });
                                        } else {
                                          setNewUser({
                                            ...newUser,
                                            permissions: newUser.permissions.filter(p => p !== perm.id)
                                          });
                                        }
                                      }}
                                    />
                                    <Label htmlFor={perm.id} className="text-sm">{perm.label}</Label>
                                  </div>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <DialogFooter>
                      <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                        Cancel
                      </Button>
                      <Button onClick={handleCreateUser} className="bg-brand-blue hover:bg-brand-blue/90">
                        Create User
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1">
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <Input
                  placeholder="Search users by name or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="suspended">Suspended</SelectItem>
              </SelectContent>
            </Select>
            <Select value={roleFilter} onValueChange={setRoleFilter}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Roles</SelectItem>
                <SelectItem value="master">Masters</SelectItem>
                <SelectItem value="copier">Copiers</SelectItem>
                <SelectItem value="student">Students</SelectItem>
                <SelectItem value="affiliate">Affiliates</SelectItem>
                <SelectItem value="staff">Staff</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Users Table */}
          <div className="border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>KYC Status</TableHead>
                  <TableHead>Join Date</TableHead>
                  <TableHead>Last Login</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell>
                      <div className="flex items-center space-x-3">
                        <Avatar className="w-8 h-8">
                          <AvatarImage src={user.avatar} />
                          <AvatarFallback>
                            {user.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{user.name}</p>
                          <p className="text-sm text-gray-500">{user.email}</p>
                          {user.adminRole && (
                            <Badge variant="outline" className="text-xs mt-1">
                              {user.adminRole.replace('-', ' ').toUpperCase()}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={getRoleColor(user.role)}>
                        {user.role.toUpperCase()}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={getStatusBadgeColor(user.status)}>
                        {user.status.toUpperCase()}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <span className={`text-sm font-medium ${getKycStatusColor(user.kycStatus)}`}>
                        {user.kycStatus.replace('-', ' ').toUpperCase()}
                      </span>
                    </TableCell>
                    <TableCell className="text-sm">{user.joinDate}</TableCell>
                    <TableCell className="text-sm">{user.lastLogin || 'Never'}</TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setSelectedUser(user);
                            setShowUserDialog(true);
                          }}
                        >
                          <Eye size={16} />
                        </Button>
                        {hasPermission('users.manage') && (
                          <Button variant="ghost" size="sm">
                            <Edit3 size={16} />
                          </Button>
                        )}
                        {hasPermission('users.delete') && (
                          <Button variant="ghost" size="sm" className="text-red-600">
                            <Trash2 size={16} />
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* User Details Dialog */}
      <Dialog open={showUserDialog} onOpenChange={setShowUserDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>User Details</DialogTitle>
          </DialogHeader>
          {selectedUser && (
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <Avatar className="w-16 h-16">
                  <AvatarImage src={selectedUser.avatar} />
                  <AvatarFallback>
                    {selectedUser.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="text-lg font-bold">{selectedUser.name}</h3>
                  <p className="text-gray-600">{selectedUser.email}</p>
                  <div className="flex items-center space-x-2 mt-2">
                    <Badge className={getRoleColor(selectedUser.role)}>
                      {selectedUser.role.toUpperCase()}
                    </Badge>
                    <Badge variant="outline" className={getStatusBadgeColor(selectedUser.status)}>
                      {selectedUser.status.toUpperCase()}
                    </Badge>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <MapPin size={16} className="text-gray-400" />
                    <span className="text-sm">{selectedUser.country}</span>
                  </div>
                  {selectedUser.phone && (
                    <div className="flex items-center space-x-2">
                      <Phone size={16} className="text-gray-400" />
                      <span className="text-sm">{selectedUser.phone}</span>
                    </div>
                  )}
                  <div className="flex items-center space-x-2">
                    <Calendar size={16} className="text-gray-400" />
                    <span className="text-sm">Joined {selectedUser.joinDate}</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div>
                    <p className="text-sm text-gray-600">Trading Accounts</p>
                    <p className="font-medium">{selectedUser.tradingAccounts}</p>
                  </div>
                  {selectedUser.totalVolume && (
                    <div>
                      <p className="text-sm text-gray-600">Total Volume</p>
                      <p className="font-medium">${selectedUser.totalVolume.toLocaleString()}</p>
                    </div>
                  )}
                  <div>
                    <p className="text-sm text-gray-600">KYC Status</p>
                    <p className={`font-medium ${getKycStatusColor(selectedUser.kycStatus)}`}>
                      {selectedUser.kycStatus.replace('-', ' ').toUpperCase()}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowUserDialog(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
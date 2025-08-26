import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Progress } from "../ui/progress";
import { 
  UserPlus, 
  DollarSign, 
  TrendingUp, 
  Link, 
  Eye, 
  Edit3, 
  Download, 
  Upload,
  Search,
  Filter,
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle,
  Target,
  MousePointer,
  Users,
  Calendar,
  BarChart3,
  FileText,
  Globe,
  Mail,
  Phone
} from "lucide-react";
import { useAdmin } from "../AdminContext";

export function AffiliateManagement() {
  const { adminUser, hasPermission } = useAdmin();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedAffiliate, setSelectedAffiliate] = useState<string | null>(null);

  const affiliateStats = [
    { label: 'Total Affiliates', value: '2,847', change: '+15.3%', icon: UserPlus },
    { label: 'Total Commissions Paid', value: '$847K', change: '+23.7%', icon: DollarSign },
    { label: 'Monthly Growth', value: '+23.1%', change: 'vs last month', icon: TrendingUp },
    { label: 'Active Campaigns', value: '12', change: '3 pending', icon: Link }
  ];

  const topAffiliates = [
    {
      id: 'aff_001',
      name: 'TradingGuru Network',
      email: 'partnerships@tradingguru.com',
      phone: '+1-555-0123',
      website: 'tradingguru.com',
      type: 'Media Company',
      joinDate: '2023-02-15',
      referrals: 1247,
      conversions: 892,
      conversionRate: 71.5,
      clicks: 15420,
      commissionRate: 25,
      commissionEarned: 45230,
      lastActivity: '2024-01-26',
      status: 'active',
      tier: 'platinum',
      countries: ['US', 'CA', 'UK'],
      manager: 'Lisa Affiliate'
    },
    {
      id: 'aff_002',
      name: 'Forex Academy Pro',
      email: 'partnership@forexacademy.com',
      phone: '+44-20-7123-4567',
      website: 'forexacademypro.com',
      type: 'Educational Platform',
      joinDate: '2023-04-10',
      referrals: 856,
      conversions: 623,
      conversionRate: 72.8,
      clicks: 11250,
      commissionRate: 30,
      commissionEarned: 31150,
      lastActivity: '2024-01-25',
      status: 'active',
      tier: 'gold',
      countries: ['UK', 'EU', 'AU'],
      manager: 'Lisa Affiliate'
    },
    {
      id: 'aff_003',
      name: 'CryptoSignals Hub',
      email: 'admin@cryptosignals.io',
      phone: '+1-555-0789',
      website: 'cryptosignals.io',
      type: 'Signal Provider',
      joinDate: '2023-06-22',
      referrals: 445,
      conversions: 234,
      conversionRate: 52.6,
      clicks: 8760,
      commissionRate: 20,
      commissionEarned: 18920,
      lastActivity: '2024-01-24',
      status: 'active',
      tier: 'silver',
      countries: ['US', 'CA'],
      manager: 'David Data'
    },
    {
      id: 'aff_004',
      name: 'Investment Influencer',
      email: 'business@investinfluencer.com',
      phone: '+1-555-0456',
      website: 'investinfluencer.com',
      type: 'Influencer',
      joinDate: '2023-08-15',
      referrals: 234,
      conversions: 89,
      conversionRate: 38.0,
      clicks: 5890,
      commissionRate: 15,
      commissionEarned: 8450,
      lastActivity: '2024-01-23',
      status: 'under_review',
      tier: 'bronze',
      countries: ['US'],
      manager: 'Lisa Affiliate'
    }
  ];

  const pendingPayouts = [
    {
      affiliateId: 'aff_001',
      affiliateName: 'TradingGuru Network',
      amount: 5420,
      period: 'January 2024',
      conversions: 127,
      status: 'pending_review',
      submittedDate: '2024-01-25',
      dueDate: '2024-02-01'
    },
    {
      affiliateId: 'aff_002',
      affiliateName: 'Forex Academy Pro',
      amount: 3890,
      period: 'January 2024',
      conversions: 98,
      status: 'approved',
      submittedDate: '2024-01-24',
      dueDate: '2024-02-01'
    },
    {
      affiliateId: 'aff_003',
      affiliateName: 'CryptoSignals Hub',
      amount: 2340,
      period: 'January 2024',
      conversions: 45,
      status: 'processing',
      submittedDate: '2024-01-23',
      dueDate: '2024-02-01'
    }
  ];

  const fraudAlerts = [
    {
      affiliateId: 'aff_005',
      affiliateName: 'Suspicious Partner XYZ',
      type: 'Click Fraud',
      severity: 'high',
      description: 'Unusual click patterns detected - 89% clicks from same IP range',
      detectedDate: '2024-01-25',
      status: 'investigating'
    },
    {
      affiliateId: 'aff_006',
      affiliateName: 'Quick Traffic Inc',
      type: 'Invalid Conversions',
      severity: 'medium',
      description: 'Multiple accounts created with similar details',
      detectedDate: '2024-01-24',
      status: 'resolved'
    }
  ];

  const campaignData = [
    {
      id: 'camp_001',
      name: 'Q1 2024 Bonus Campaign',
      type: 'Deposit Bonus',
      startDate: '2024-01-01',
      endDate: '2024-03-31',
      status: 'active',
      participants: 145,
      conversions: 67,
      revenue: 23450
    },
    {
      id: 'camp_002',
      name: 'Forex Education Series',
      type: 'Educational Content',
      startDate: '2024-01-15',
      endDate: '2024-02-15',
      status: 'active',
      participants: 89,
      conversions: 34,
      revenue: 15670
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'under_review': return 'bg-orange-100 text-orange-800';
      case 'suspended': return 'bg-red-100 text-red-800';
      case 'inactive': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'platinum': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'gold': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'silver': return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'bronze': return 'bg-orange-100 text-orange-800 border-orange-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const filteredAffiliates = topAffiliates.filter(affiliate => {
    const matchesSearch = affiliate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         affiliate.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || affiliate.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Role-specific content
  const isAffiliateDataManager = adminUser?.role === 'affiliate-data-manager';
  const isAffiliateManager = adminUser?.role === 'affiliate-manager';

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {affiliateStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">{stat.label}</p>
                    <p className="text-2xl font-bold text-brand-black">{stat.value}</p>
                    <p className="text-sm text-green-600 font-medium">{stat.change}</p>
                  </div>
                  <div className="w-12 h-12 bg-brand-blue rounded-lg flex items-center justify-center">
                    <Icon size={24} className="text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="affiliates" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5 lg:w-auto">
          <TabsTrigger value="affiliates">Affiliates</TabsTrigger>
          <TabsTrigger value="payouts">Payouts</TabsTrigger>
          <TabsTrigger value="campaigns">Campaigns</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          {(isAffiliateDataManager || hasPermission('*')) && (
            <TabsTrigger value="fraud">Fraud Detection</TabsTrigger>
          )}
        </TabsList>

        {/* Affiliates Tab */}
        <TabsContent value="affiliates">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-brand-black">Affiliate Partners</CardTitle>
                  <CardDescription>Manage affiliate partnerships and performance</CardDescription>
                </div>
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm">
                    <Upload size={16} className="mr-2" />
                    Import
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download size={16} className="mr-2" />
                    Export
                  </Button>
                  {isAffiliateManager && (
                    <Button className="bg-brand-blue hover:bg-brand-blue/90">
                      <UserPlus size={16} className="mr-2" />
                      Add Partner
                    </Button>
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
                      placeholder="Search affiliates by name or email..."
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
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="under_review">Under Review</SelectItem>
                    <SelectItem value="suspended">Suspended</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Affiliates Table */}
              <div className="border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Partner</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Performance</TableHead>
                      <TableHead>Commission</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredAffiliates.map((affiliate) => (
                      <TableRow key={affiliate.id}>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="flex items-center space-x-3">
                              <div>
                                <p className="font-medium text-brand-black">{affiliate.name}</p>
                                <p className="text-sm text-gray-500">{affiliate.email}</p>
                                <p className="text-xs text-gray-400">{affiliate.website}</p>
                              </div>
                              <Badge variant="outline" className={getTierColor(affiliate.tier)}>
                                {affiliate.tier.toUpperCase()}
                              </Badge>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="text-sm font-medium">{affiliate.type}</p>
                            <p className="text-xs text-gray-500">
                              {affiliate.countries.join(', ')}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="flex items-center space-x-2">
                              <MousePointer size={14} className="text-gray-400" />
                              <span className="text-sm">{affiliate.clicks.toLocaleString()} clicks</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Users size={14} className="text-gray-400" />
                              <span className="text-sm">{affiliate.referrals.toLocaleString()} referrals</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Target size={14} className="text-brand-blue" />
                              <span className="text-sm font-medium text-brand-blue">
                                {affiliate.conversionRate}% conversion
                              </span>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium text-green-600">
                              ${affiliate.commissionEarned.toLocaleString()}
                            </p>
                            <p className="text-xs text-gray-500">
                              {affiliate.commissionRate}% rate
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className={getStatusColor(affiliate.status)}>
                            {affiliate.status.replace('_', ' ').toUpperCase()}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button variant="ghost" size="sm">
                              <Eye size={16} />
                            </Button>
                            {(isAffiliateManager || hasPermission('*')) && (
                              <Button variant="ghost" size="sm">
                                <Edit3 size={16} />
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
        </TabsContent>

        {/* Payouts Tab */}
        <TabsContent value="payouts">
          <div className="grid lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-brand-black">Pending Payouts</CardTitle>
                <CardDescription>Commission payments awaiting approval</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pendingPayouts.map((payout, index) => (
                    <div key={index} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h4 className="font-medium text-brand-black">{payout.affiliateName}</h4>
                          <p className="text-sm text-gray-600">{payout.period}</p>
                        </div>
                        <Badge 
                          variant="outline" 
                          className={
                            payout.status === 'approved' ? 'text-green-600 border-green-600' :
                            payout.status === 'processing' ? 'text-blue-600 border-blue-600' :
                            'text-yellow-600 border-yellow-600'
                          }
                        >
                          {payout.status.replace('_', ' ').toUpperCase()}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-sm mb-4">
                        <div>
                          <p className="text-gray-600">Amount</p>
                          <p className="font-bold text-green-600">${payout.amount.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-gray-600">Conversions</p>
                          <p className="font-medium">{payout.conversions}</p>
                        </div>
                        <div>
                          <p className="text-gray-600">Due Date</p>
                          <p className="font-medium">{payout.dueDate}</p>
                        </div>
                      </div>
                      {(isAffiliateManager || hasPermission('finance.manage')) && (
                        <div className="flex space-x-2">
                          <Button size="sm" className="bg-green-600 hover:bg-green-700">
                            <CheckCircle size={16} className="mr-2" />
                            Approve
                          </Button>
                          <Button size="sm" variant="outline" className="text-red-600 border-red-600">
                            <XCircle size={16} className="mr-2" />
                            Reject
                          </Button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-brand-black">Payout Statistics</CardTitle>
                <CardDescription>Monthly commission overview</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>January 2024 Payouts</span>
                      <span className="font-medium">$11,650</span>
                    </div>
                    <Progress value={75} className="h-2" />
                    <p className="text-xs text-gray-500 mt-1">75% processed</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div className="p-3 bg-green-50 rounded-lg">
                      <p className="text-2xl font-bold text-green-600">$847K</p>
                      <p className="text-sm text-gray-600">Total Paid (YTD)</p>
                    </div>
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <p className="text-2xl font-bold text-brand-blue">$23K</p>
                      <p className="text-sm text-gray-600">Avg Monthly</p>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-3">Top Earners This Month</h4>
                    <div className="space-y-2">
                      {topAffiliates.slice(0, 3).map((affiliate, index) => (
                        <div key={index} className="flex justify-between items-center">
                          <span className="text-sm">{affiliate.name}</span>
                          <span className="font-medium text-green-600">
                            ${(affiliate.commissionEarned * 0.1).toLocaleString()}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Campaigns Tab */}
        <TabsContent value="campaigns">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-brand-black">Marketing Campaigns</CardTitle>
                  <CardDescription>Manage promotional campaigns and tracking</CardDescription>
                </div>
                {isAffiliateManager && (
                  <Button className="bg-brand-orange hover:bg-brand-orange/90">
                    <Link size={16} className="mr-2" />
                    Create Campaign
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {campaignData.map((campaign) => (
                  <div key={campaign.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="font-medium text-brand-black">{campaign.name}</h4>
                        <p className="text-sm text-gray-600">{campaign.type}</p>
                      </div>
                      <Badge className="bg-green-100 text-green-800">
                        {campaign.status.toUpperCase()}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-4 gap-4 text-sm">
                      <div>
                        <p className="text-gray-600">Duration</p>
                        <p className="font-medium">{campaign.startDate} - {campaign.endDate}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Participants</p>
                        <p className="font-medium">{campaign.participants}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Conversions</p>
                        <p className="font-medium text-brand-blue">{campaign.conversions}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Revenue</p>
                        <p className="font-medium text-green-600">${campaign.revenue.toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics">
          <div className="grid lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-brand-black">Conversion Analytics</CardTitle>
                <CardDescription>Detailed performance metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <p className="text-2xl font-bold text-brand-blue">73.2%</p>
                      <p className="text-sm text-gray-600">Avg Conversion Rate</p>
                    </div>
                    <div className="text-center p-4 bg-orange-50 rounded-lg">
                      <p className="text-2xl font-bold text-brand-orange">$127</p>
                      <p className="text-sm text-gray-600">Avg Revenue per Click</p>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-3">Top Converting Countries</h4>
                    <div className="space-y-2">
                      {[
                        { country: 'United States', rate: 78.5 },
                        { country: 'United Kingdom', rate: 72.3 },
                        { country: 'Canada', rate: 69.8 },
                        { country: 'Australia', rate: 67.2 }
                      ].map((item, index) => (
                        <div key={index} className="flex justify-between items-center">
                          <span className="text-sm">{item.country}</span>
                          <div className="flex items-center space-x-2">
                            <div className="w-16 bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-brand-blue h-2 rounded-full" 
                                style={{ width: `${item.rate}%` }}
                              />
                            </div>
                            <span className="text-sm font-medium">{item.rate}%</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-brand-black">Traffic Sources</CardTitle>
                <CardDescription>Affiliate traffic breakdown</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { source: 'Organic Search', percentage: 35, traffic: 12450 },
                    { source: 'Social Media', percentage: 28, traffic: 9980 },
                    { source: 'Email Marketing', percentage: 22, traffic: 7830 },
                    { source: 'Direct', percentage: 15, traffic: 5340 }
                  ].map((source, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm font-medium">{source.source}</span>
                        <span className="text-sm text-gray-600">{source.percentage}%</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Progress value={source.percentage} className="flex-1 h-2" />
                        <span className="text-xs text-gray-500">{source.traffic.toLocaleString()}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Fraud Detection Tab - Only for Data Manager */}
        {(isAffiliateDataManager || hasPermission('*')) && (
          <TabsContent value="fraud">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-brand-black">
                  <AlertTriangle size={20} className="text-red-600" />
                  <span>Fraud Detection & Security</span>
                </CardTitle>
                <CardDescription>Monitor suspicious activities and protect platform integrity</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-red-50 rounded-lg border border-red-200">
                      <p className="text-2xl font-bold text-red-600">2</p>
                      <p className="text-sm text-gray-600">Active Alerts</p>
                    </div>
                    <div className="text-center p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                      <p className="text-2xl font-bold text-yellow-600">8</p>
                      <p className="text-sm text-gray-600">Under Investigation</p>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
                      <p className="text-2xl font-bold text-green-600">23</p>
                      <p className="text-sm text-gray-600">Resolved This Month</p>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-4">Recent Fraud Alerts</h4>
                    <div className="space-y-4">
                      {fraudAlerts.map((alert, index) => (
                        <div key={index} className="border rounded-lg p-4 border-l-4 border-l-red-500">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center space-x-2 mb-2">
                                <Badge 
                                  variant="outline" 
                                  className={
                                    alert.severity === 'high' ? 'text-red-600 border-red-600' :
                                    'text-yellow-600 border-yellow-600'
                                  }
                                >
                                  {alert.severity.toUpperCase()}
                                </Badge>
                                <span className="font-medium">{alert.type}</span>
                              </div>
                              <h5 className="font-medium text-brand-black">{alert.affiliateName}</h5>
                              <p className="text-sm text-gray-600 mb-2">{alert.description}</p>
                              <p className="text-xs text-gray-500">
                                Detected: {alert.detectedDate} | Status: {alert.status}
                              </p>
                            </div>
                            <div className="flex space-x-2">
                              <Button size="sm" variant="outline">
                                <Eye size={16} className="mr-2" />
                                Investigate
                              </Button>
                              <Button size="sm" className="bg-red-600 hover:bg-red-700">
                                <XCircle size={16} className="mr-2" />
                                Block
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        )}
      </Tabs>
    </div>
  );
}
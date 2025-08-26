import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { TrendingUp, Building2, Users, DollarSign, CheckCircle, AlertTriangle, Eye, Edit3 } from "lucide-react";

export function TradingManagement() {
  const tradingStats = [
    { label: 'Total Trading Accounts', value: '18,726', icon: Building2 },
    { label: 'Master Traders', value: '1,247', icon: Users },
    { label: 'Total Volume (24h)', value: '$2.4M', icon: DollarSign },
    { label: 'Active Trades', value: '8,452', icon: TrendingUp }
  ];

  const masterApplications = [
    {
      id: 'app_001',
      name: 'Alex Thompson',
      email: 'alex.t@email.com',
      experience: '5 years',
      winRate: '78%',
      avgReturn: '15.2%',
      status: 'pending',
      submittedDate: '2024-01-24'
    },
    {
      id: 'app_002',
      name: 'Maria Santos',
      email: 'maria.s@email.com',
      experience: '3 years',
      winRate: '82%',
      avgReturn: '18.7%',
      status: 'under_review',
      submittedDate: '2024-01-23'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {tradingStats.map((stat, index) => {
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

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Master Trader Applications */}
        <Card>
          <CardHeader>
            <CardTitle>Master Trader Applications</CardTitle>
            <CardDescription>Review and approve master trader applications</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {masterApplications.map((app) => (
                <div key={app.id} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h4 className="font-medium">{app.name}</h4>
                      <p className="text-sm text-gray-600">{app.email}</p>
                    </div>
                    <Badge variant="outline" className="text-yellow-600">
                      {app.status.replace('_', ' ').toUpperCase()}
                    </Badge>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="text-gray-600">Experience</p>
                      <p className="font-medium">{app.experience}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Win Rate</p>
                      <p className="font-medium text-green-600">{app.winRate}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Avg Return</p>
                      <p className="font-medium text-blue-600">{app.avgReturn}</p>
                    </div>
                  </div>
                  <div className="flex space-x-2 mt-4">
                    <Button size="sm" variant="outline">
                      <Eye size={16} className="mr-2" />
                      Review
                    </Button>
                    <Button size="sm" className="bg-green-600 hover:bg-green-700">
                      <CheckCircle size={16} className="mr-2" />
                      Approve
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600">
                      <AlertTriangle size={16} className="mr-2" />
                      Reject
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Trading Account Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Trading Account Overview</CardTitle>
            <CardDescription>Monitor MT4/MT5 account connections and status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div>
                  <p className="font-medium">MT4 Connections</p>
                  <p className="text-sm text-gray-600">12,450 active accounts</p>
                </div>
                <div className="text-green-600">
                  <CheckCircle size={24} />
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div>
                  <p className="font-medium">MT5 Connections</p>
                  <p className="text-sm text-gray-600">6,276 active accounts</p>
                </div>
                <div className="text-blue-600">
                  <CheckCircle size={24} />
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                <div>
                  <p className="font-medium">Connection Issues</p>
                  <p className="text-sm text-gray-600">23 accounts need attention</p>
                </div>
                <div className="text-yellow-600">
                  <AlertTriangle size={24} />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Trading Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Trading Activity</CardTitle>
          <CardDescription>Monitor live trading activity and performance</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Trader</TableHead>
                <TableHead>Account</TableHead>
                <TableHead>Instrument</TableHead>
                <TableHead>Volume</TableHead>
                <TableHead>P&L</TableHead>
                <TableHead>Copiers</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell>John Smith</TableCell>
                <TableCell>MT5-789123</TableCell>
                <TableCell>EUR/USD</TableCell>
                <TableCell>$50,000</TableCell>
                <TableCell className="text-green-600">+$2,340</TableCell>
                <TableCell>45</TableCell>
                <TableCell>
                  <Badge className="bg-green-100 text-green-800">Active</Badge>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Sarah Johnson</TableCell>
                <TableCell>MT4-456789</TableCell>
                <TableCell>GBP/USD</TableCell>
                <TableCell>$25,000</TableCell>
                <TableCell className="text-red-600">-$890</TableCell>
                <TableCell>23</TableCell>
                <TableCell>
                  <Badge className="bg-red-100 text-red-800">Closed</Badge>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
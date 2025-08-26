import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Badge } from "../ui/badge";
import { BarChart3, TrendingUp, DollarSign, Users, Download, Calendar, Eye } from "lucide-react";

export function ReportsAnalytics() {
  const reportCategories = [
    {
      title: 'Financial Reports',
      reports: [
        { name: 'Revenue Analytics', description: 'Platform revenue and growth metrics', lastGenerated: '2024-01-26' },
        { name: 'Commission Payouts', description: 'Affiliate and master trader commissions', lastGenerated: '2024-01-25' },
        { name: 'Transaction History', description: 'All platform financial transactions', lastGenerated: '2024-01-26' }
      ]
    },
    {
      title: 'Trading Reports',
      reports: [
        { name: 'Trading Volume Analysis', description: 'Daily, weekly, and monthly trading volumes', lastGenerated: '2024-01-26' },
        { name: 'Master Trader Performance', description: 'Top performing traders and strategies', lastGenerated: '2024-01-25' },
        { name: 'Copy Trading Analytics', description: 'Copy trading success rates and metrics', lastGenerated: '2024-01-24' }
      ]
    },
    {
      title: 'User Analytics',
      reports: [
        { name: 'User Growth Report', description: 'User acquisition and retention metrics', lastGenerated: '2024-01-26' },
        { name: 'Engagement Analytics', description: 'Platform usage and engagement patterns', lastGenerated: '2024-01-25' },
        { name: 'Geographic Distribution', description: 'User distribution by country and region', lastGenerated: '2024-01-24' }
      ]
    },
    {
      title: 'Affiliate Reports',
      reports: [
        { name: 'Affiliate Performance', description: 'Conversion rates and commission analytics', lastGenerated: '2024-01-26' },
        { name: 'Campaign Analytics', description: 'Marketing campaign performance metrics', lastGenerated: '2024-01-25' },
        { name: 'Partner ROI Analysis', description: 'Return on investment for affiliate partnerships', lastGenerated: '2024-01-23' }
      ]
    }
  ];

  const quickStats = [
    { label: 'Total Reports Generated', value: '1,247', icon: BarChart3 },
    { label: 'Monthly Active Reports', value: '156', icon: Calendar },
    { label: 'Automated Reports', value: '89', icon: TrendingUp },
    { label: 'Custom Reports', value: '67', icon: Eye }
  ];

  return (
    <div className="space-y-6">
      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {quickStats.map((stat, index) => {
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

      {/* Report Generation */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Generate Custom Report</CardTitle>
              <CardDescription>Create custom reports with specific parameters and date ranges</CardDescription>
            </div>
            <Button className="bg-brand-blue hover:bg-brand-blue/90">
              <Download size={16} className="mr-2" />
              Generate Report
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Report Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="financial">Financial</SelectItem>
                <SelectItem value="trading">Trading</SelectItem>
                <SelectItem value="users">Users</SelectItem>
                <SelectItem value="affiliate">Affiliate</SelectItem>
              </SelectContent>
            </Select>
            
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Date Range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7d">Last 7 days</SelectItem>
                <SelectItem value="30d">Last 30 days</SelectItem>
                <SelectItem value="90d">Last 90 days</SelectItem>
                <SelectItem value="1y">Last year</SelectItem>
              </SelectContent>
            </Select>
            
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Format" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pdf">PDF</SelectItem>
                <SelectItem value="excel">Excel</SelectItem>
                <SelectItem value="csv">CSV</SelectItem>
              </SelectContent>
            </Select>
            
            <Button variant="outline" className="w-full">
              <Eye size={16} className="mr-2" />
              Preview
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Available Reports */}
      <div className="grid lg:grid-cols-2 gap-6">
        {reportCategories.map((category, categoryIndex) => (
          <Card key={categoryIndex}>
            <CardHeader>
              <CardTitle>{category.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {category.reports.map((report, reportIndex) => (
                  <div key={reportIndex} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <h4 className="font-medium">{report.name}</h4>
                      <p className="text-sm text-gray-600">{report.description}</p>
                      <p className="text-xs text-gray-500 mt-1">Last generated: {report.lastGenerated}</p>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        <Eye size={16} />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Download size={16} />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Analytics Dashboard Preview */}
      <Card>
        <CardHeader>
          <CardTitle>Analytics Dashboard</CardTitle>
          <CardDescription>Real-time platform metrics and key performance indicators</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-4">
              <h4 className="font-semibold">Platform Metrics</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm">Daily Active Users</span>
                  <span className="font-medium">12,456</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Trading Volume (24h)</span>
                  <span className="font-medium">$2.4M</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">New Registrations</span>
                  <span className="font-medium">145</span>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-semibold">Revenue Metrics</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm">Monthly Revenue</span>
                  <span className="font-medium text-green-600">$847K</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Commission Paid</span>
                  <span className="font-medium">$234K</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Net Profit</span>
                  <span className="font-medium text-blue-600">$613K</span>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-semibold">Growth Metrics</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm">User Growth (MoM)</span>
                  <span className="font-medium text-green-600">+15.3%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Revenue Growth</span>
                  <span className="font-medium text-green-600">+23.7%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Retention Rate</span>
                  <span className="font-medium">87.2%</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
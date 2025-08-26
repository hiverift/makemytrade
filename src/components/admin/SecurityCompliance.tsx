import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Alert, AlertDescription } from "../ui/alert";
import { Switch } from "../ui/switch";
import { Shield, AlertTriangle, CheckCircle, Lock, Eye, FileText, Users, Activity } from "lucide-react";

export function SecurityCompliance() {
  const securityStats = [
    { label: 'Security Score', value: '98%', icon: Shield },
    { label: 'Active Alerts', value: '2', icon: AlertTriangle },
    { label: 'Compliance Level', value: '100%', icon: CheckCircle },
    { label: 'Last Audit', value: '7 days ago', icon: FileText }
  ];

  const securityAlerts = [
    {
      type: 'warning',
      title: 'Multiple login attempts detected',
      description: 'User ID: usr_12345 - 5 failed attempts from IP: 192.168.1.100',
      time: '2 hours ago',
      severity: 'medium'
    },
    {
      type: 'info',
      title: 'Security scan completed',
      description: 'Weekly security scan completed successfully. No vulnerabilities found.',
      time: '1 day ago',
      severity: 'low'
    }
  ];

  const complianceChecks = [
    { name: 'KYC Verification Process', status: 'compliant', lastCheck: '2024-01-26' },
    { name: 'AML Monitoring', status: 'compliant', lastCheck: '2024-01-26' },
    { name: 'Data Protection (GDPR)', status: 'compliant', lastCheck: '2024-01-25' },
    { name: 'Financial Regulations', status: 'compliant', lastCheck: '2024-01-24' },
    { name: 'User Privacy Controls', status: 'compliant', lastCheck: '2024-01-26' }
  ];

  return (
    <div className="space-y-6">
      {/* Security Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {securityStats.map((stat, index) => {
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
        {/* Security Alerts */}
        <Card>
          <CardHeader>
            <CardTitle>Security Alerts</CardTitle>
            <CardDescription>Monitor security events and potential threats</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {securityAlerts.map((alert, index) => (
                <Alert key={index} className={
                  alert.severity === 'high' ? 'border-red-200 bg-red-50' :
                  alert.severity === 'medium' ? 'border-yellow-200 bg-yellow-50' :
                  'border-blue-200 bg-blue-50'
                }>
                  <AlertTriangle size={16} />
                  <AlertDescription>
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-medium">{alert.title}</h4>
                        <p className="text-sm mt-1">{alert.description}</p>
                        <p className="text-xs text-gray-500 mt-2">{alert.time}</p>
                      </div>
                      <Badge 
                        variant="outline" 
                        className={
                          alert.severity === 'high' ? 'text-red-600 border-red-600' :
                          alert.severity === 'medium' ? 'text-yellow-600 border-yellow-600' :
                          'text-blue-600 border-blue-600'
                        }
                      >
                        {alert.severity.toUpperCase()}
                      </Badge>
                    </div>
                  </AlertDescription>
                </Alert>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Compliance Status */}
        <Card>
          <CardHeader>
            <CardTitle>Compliance Status</CardTitle>
            <CardDescription>Track regulatory compliance and audit status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {complianceChecks.map((check, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <h4 className="font-medium">{check.name}</h4>
                    <p className="text-sm text-gray-600">Last checked: {check.lastCheck}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge className="bg-green-100 text-green-800">
                      {check.status.toUpperCase()}
                    </Badge>
                    <CheckCircle size={16} className="text-green-600" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Security Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Security Settings</CardTitle>
          <CardDescription>Configure platform security and access controls</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium">Two-Factor Authentication Required</h4>
                <p className="text-sm text-gray-600">Require 2FA for all admin accounts</p>
              </div>
              <Switch defaultChecked />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium">Login Attempt Monitoring</h4>
                <p className="text-sm text-gray-600">Monitor and alert on suspicious login attempts</p>
              </div>
              <Switch defaultChecked />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium">IP Whitelist</h4>
                <p className="text-sm text-gray-600">Restrict admin access to approved IP addresses</p>
              </div>
              <Switch />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium">Session Timeout</h4>
                <p className="text-sm text-gray-600">Automatic logout after 30 minutes of inactivity</p>
              </div>
              <Switch defaultChecked />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium">Audit Logging</h4>
                <p className="text-sm text-gray-600">Log all administrative actions and data access</p>
              </div>
              <Switch defaultChecked />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* User Access Management */}
      <Card>
        <CardHeader>
          <CardTitle>User Access Management</CardTitle>
          <CardDescription>Manage user permissions and access levels</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-4">
              <h4 className="font-semibold">Recent Access Requests</h4>
              <div className="space-y-2">
                <div className="p-3 border rounded">
                  <p className="font-medium text-sm">Mike Johnson</p>
                  <p className="text-xs text-gray-600">Requesting affiliate data access</p>
                  <div className="flex space-x-2 mt-2">
                    <Button size="sm" className="bg-green-600 hover:bg-green-700">Approve</Button>
                    <Button size="sm" variant="outline">Deny</Button>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-semibold">Permission Changes</h4>
              <div className="space-y-2">
                <div className="text-sm">
                  <p>Sarah Data Manager - <span className="text-green-600">Granted</span> affiliate data access</p>
                  <p className="text-xs text-gray-500">2 hours ago</p>
                </div>
                <div className="text-sm">
                  <p>John Finance - <span className="text-red-600">Revoked</span> user management access</p>
                  <p className="text-xs text-gray-500">1 day ago</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-semibold">Security Actions</h4>
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <Lock size={16} className="mr-2" />
                  Force Password Reset
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Eye size={16} className="mr-2" />
                  View Audit Logs
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Activity size={16} className="mr-2" />
                  Session Management
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
import { useState } from "react";
import { Button } from "../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Alert, AlertDescription } from "../ui/alert";
import { Shield, Eye, EyeOff, ArrowLeft, Lock } from "lucide-react";
import { useAdmin } from "../AdminContext";
import { toast } from "sonner@2.0.3";

interface AdminLoginProps {
  onBack: () => void;
}

export function AdminLogin({ onBack }: AdminLoginProps) {
  const { adminLogin } = useAdmin();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const success = await adminLogin(formData.email, formData.password);
      
      if (success) {
        toast.success('Welcome to Make My Trade Admin Portal');
      } else {
        setError('Invalid credentials. Please check your email and password.');
      }
    } catch (err) {
      setError('Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const demoAccounts = [
    { email: 'admin@makemytrade.com', role: 'Super Admin', password: 'admin123' },
    { email: 'finance@makemytrade.com', role: 'Finance Manager', password: 'demo123' },
    { email: 'courses@makemytrade.com', role: 'Course Manager', password: 'demo123' },
    { email: 'affiliate@makemytrade.com', role: 'Affiliate Manager', password: 'demo123' },
    { email: 'data@makemytrade.com', role: 'Affiliate Data Manager', password: 'demo123' },
    { email: 'support@makemytrade.com', role: 'Support Team', password: 'demo123' },
    { email: 'compliance@makemytrade.com', role: 'Compliance Officer', password: 'demo123' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-blue via-purple-600 to-brand-orange flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Button
          variant="ghost"
          onClick={onBack}
          className="mb-6 text-white hover:bg-white/10"
        >
          <ArrowLeft size={20} className="mr-2" />
          Back to Site
        </Button>

        <Card className="shadow-2xl">
          <CardHeader className="text-center pb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-brand-blue to-brand-orange rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield size={32} className="text-white" />
            </div>
            <CardTitle className="text-2xl text-brand-black">
              Make My Trade
            </CardTitle>
            <CardDescription className="text-lg">
              Admin Portal Access
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="Enter your admin email"
                  required
                />
              </div>

              <div>
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    placeholder="Enter your password"
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 p-0"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </Button>
                </div>
              </div>

              {error && (
                <Alert className="border-red-200 bg-red-50">
                  <AlertDescription className="text-red-800">
                    {error}
                  </AlertDescription>
                </Alert>
              )}

              <Button
                type="submit"
                className="w-full bg-brand-blue hover:bg-brand-blue/90 text-white"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                    Logging in...
                  </>
                ) : (
                  <>
                    <Lock size={16} className="mr-2" />
                    Access Admin Portal
                  </>
                )}
              </Button>
            </form>

            {/* Demo Accounts for Testing */}
            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <h4 className="font-semibold text-sm mb-3 text-gray-700">Demo Admin Accounts</h4>
              <div className="space-y-2 text-xs">
                {demoAccounts.map((account, index) => (
                  <div 
                    key={index}
                    className="flex justify-between items-center p-2 bg-white rounded border cursor-pointer hover:bg-gray-50 transition-colors"
                    onClick={() => {
                      setFormData({
                        email: account.email,
                        password: account.password
                      });
                    }}
                  >
                    <div>
                      <div className="font-medium text-brand-black">{account.role}</div>
                      <div className="text-gray-500">{account.email}</div>
                    </div>
                    <div className="text-brand-blue font-mono bg-brand-blue/10 px-2 py-1 rounded">
                      {account.password}
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Click any account to auto-fill credentials and login instantly
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="text-center mt-6 text-white/80 text-sm">
          <p>© 2025 WeCopy Fintech Inc. Admin Portal</p>
          <p className="text-xs mt-1">Secure • Role-Based • Real-Time Analytics</p>
        </div>
      </div>
    </div>
  );
}
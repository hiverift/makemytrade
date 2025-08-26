import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { 
  ArrowLeft,
  Rocket,
  Globe,
  TrendingUp,
  Shield,
  Users,
  Lightbulb,
  CheckCircle,
  Target
} from "lucide-react";

interface AboutUsProps {
  onBack?: () => void;
}

export function AboutUs({ onBack }: AboutUsProps) {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-brand-blue to-purple-600 text-white py-16">
        <div className="container mx-auto px-4">
          {onBack && (
            <Button
              variant="ghost"
              onClick={onBack}
              className="mb-6 text-white hover:bg-white/10"
            >
              <ArrowLeft size={20} className="mr-2" />
              Back to Home
            </Button>
          )}
          
          <div className="text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">
              About Make My Trade
            </h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto mb-6">
              Powered by WeCopy Fintech Inc. & WECOPY FINTECH LTD
            </p>
            
            {/* Fintech Illustration */}
            <div className="mt-8 flex justify-center">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 max-w-md">
                <div className="flex items-center justify-center space-x-4 mb-4">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                    <Globe size={32} className="text-white" />
                  </div>
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-white/60 rounded-full"></div>
                    <div className="w-2 h-2 bg-white/60 rounded-full"></div>
                    <div className="w-2 h-2 bg-white/60 rounded-full"></div>
                  </div>
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                    <TrendingUp size={32} className="text-white" />
                  </div>
                </div>
                <p className="text-sm opacity-75">Connecting traders and investors globally</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Company Intro Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Side - Text */}
          <div>
            <h2 className="text-3xl font-bold mb-6 text-brand-black">
              Democratizing Global Trading
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Make My Trade is a global social trading fintech platform connecting professional traders with everyday investors. 
              We believe that everyone deserves access to profitable trading strategies, regardless of their experience level.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our innovative copy trading technology allows users to automatically replicate the trades of successful master traders, 
              creating a win-win ecosystem where knowledge and profits are shared transparently.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-brand-blue">50,000+</div>
                <div className="text-sm text-gray-600">Active Users</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-brand-orange">$100M+</div>
                <div className="text-sm text-gray-600">Trading Volume</div>
              </div>
            </div>
          </div>

          {/* Right Side - Visual */}
          <div className="text-center">
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8">
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="w-12 h-12 bg-brand-blue/20 rounded-lg flex items-center justify-center">
                  <Users size={24} className="text-brand-blue" />
                </div>
                <div className="w-12 h-12 bg-brand-orange/20 rounded-lg flex items-center justify-center">
                  <TrendingUp size={24} className="text-brand-orange" />
                </div>
                <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                  <Globe size={24} className="text-green-500" />
                </div>
              </div>
              <h3 className="font-bold text-lg mb-2">Global Financial Network</h3>
              <p className="text-gray-600">Connecting traders, investors, and opportunities worldwide</p>
            </div>
          </div>
        </div>
      </div>

      {/* Mission & Vision Section */}
      <div className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-brand-black">Our Purpose</h2>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Mission Card */}
            <Card className="text-center hover:shadow-xl transition-shadow duration-200">
              <CardHeader>
                <div className="w-16 h-16 bg-gradient-to-br from-brand-blue to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Rocket size={32} className="text-white" />
                </div>
                <CardTitle className="text-2xl">Our Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">
                  Democratize trading by making professional strategies accessible to everyone. 
                  We strive to break down barriers and provide equal opportunities for financial growth 
                  through innovative technology and transparent practices.
                </p>
              </CardContent>
            </Card>

            {/* Vision Card */}
            <Card className="text-center hover:shadow-xl transition-shadow duration-200">
              <CardHeader>
                <div className="w-16 h-16 bg-gradient-to-br from-brand-orange to-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe size={32} className="text-white" />
                </div>
                <CardTitle className="text-2xl">Our Vision</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">
                  A global network where financial growth is shared. We envision a world where successful 
                  trading strategies benefit entire communities, creating sustainable wealth and 
                  fostering collaborative financial success.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12 text-brand-black">Why Choose Make My Trade?</h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Global Community */}
          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-brand-blue/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Globe size={24} className="text-brand-blue" />
              </div>
              <CardTitle>Global Community</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">Connect with traders worldwide and access diverse trading strategies from global markets.</p>
            </CardContent>
          </Card>

          {/* Smart Investing */}
          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-brand-orange/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <TrendingUp size={24} className="text-brand-orange" />
              </div>
              <CardTitle>Smart Investing</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">Access proven strategies from professional traders with verified track records and performance data.</p>
            </CardContent>
          </Card>

          {/* Secure & Transparent */}
          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Shield size={24} className="text-green-500" />
              </div>
              <CardTitle>Secure & Transparent</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">Trade with confidence using our secure platform with full transparency and regulatory compliance.</p>
            </CardContent>
          </Card>

          {/* Shared Growth */}
          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Users size={24} className="text-purple-500" />
              </div>
              <CardTitle>Shared Growth</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">Win together as a community where success is shared between masters and copiers.</p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Our Values Section */}
      <div className="bg-gradient-to-r from-brand-black to-gray-800 text-white py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Our Core Values</h2>
          
          <div className="flex flex-col md:flex-row items-center justify-center space-y-8 md:space-y-0 md:space-x-12 max-w-4xl mx-auto">
            {/* Innovation */}
            <div className="text-center flex-1">
              <div className="w-20 h-20 bg-gradient-to-br from-brand-blue to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Lightbulb size={32} className="text-white" />
              </div>
              <h3 className="font-bold text-xl mb-4">Innovation</h3>
              <p className="text-gray-300">Cutting-edge solutions that transform the way people approach trading and investing.</p>
            </div>

            {/* Trust */}
            <div className="text-center flex-1">
              <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle size={32} className="text-white" />
              </div>
              <h3 className="font-bold text-xl mb-4">Trust</h3>
              <p className="text-gray-300">Transparency and reliability in every interaction, building lasting relationships with our community.</p>
            </div>

            {/* Collaboration */}
            <div className="text-center flex-1">
              <div className="w-20 h-20 bg-gradient-to-br from-brand-orange to-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users size={32} className="text-white" />
              </div>
              <h3 className="font-bold text-xl mb-4">Collaboration</h3>
              <p className="text-gray-300">Financial growth achieved together through shared knowledge and mutual success.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Company Information */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-brand-black">Corporate Information</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* WeCopy Fintech Inc. */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-brand-blue/10 rounded-lg flex items-center justify-center">
                    <Target size={20} className="text-brand-blue" />
                  </div>
                  <span>WeCopy Fintech Inc.</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Badge variant="outline" className="mb-2">Canadian Entity</Badge>
                  <p className="text-sm text-gray-600">
                    <strong>Registration No.:</strong> 765924709
                  </p>
                  <p className="text-sm text-gray-600">
                    <strong>Address:</strong> 420 - 744 West Hastings St, Vancouver, BC, V6C 1A5, Canada
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* WECOPY FINTECH LTD */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-brand-orange/10 rounded-lg flex items-center justify-center">
                    <Target size={20} className="text-brand-orange" />
                  </div>
                  <span>WECOPY FINTECH LTD</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Badge variant="outline" className="mb-2">UK Entity</Badge>
                  <p className="text-sm text-gray-600">
                    <strong>Registration No.:</strong> 14905703
                  </p>
                  <p className="text-sm text-gray-600">
                    <strong>Address:</strong> 71-75 Shelton Street, Covent Garden, London, WC2H 9JQ, United Kingdom
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Footer CTA */}
      <div className="bg-gradient-to-r from-brand-blue to-brand-orange text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Grow with Make My Trade?
          </h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Join our global community of traders and investors. Start your journey to financial success today.
          </p>
          <Button className="bg-white text-brand-blue hover:bg-gray-100 font-bold px-8 py-3 rounded-2xl">
            <Rocket size={20} className="mr-2" />
            Join Us Today
          </Button>
        </div>
      </div>
    </div>
  );
}
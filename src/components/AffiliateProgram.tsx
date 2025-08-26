import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { 
  DollarSign, 
  BarChart3, 
  Users, 
  ArrowLeft, 
  ArrowRight,
  PenTool,
  Send,
  Coins,
  TrendingUp,
  UserPlus,
  MessageSquare,
  GraduationCap
} from "lucide-react";

interface AffiliateProgramProps {
  onBack?: () => void;
}

export function AffiliateProgram({ onBack }: AffiliateProgramProps) {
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
              Earn More with Make My Trade Affiliate Program
            </h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto mb-8">
              Turn your reach into real income. Join our affiliate program and start earning competitive commissions today.
            </p>
            <Button className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-8 py-4 rounded-2xl text-lg">
              <UserPlus size={24} className="mr-2" />
              Become an Affiliate Partner Today
            </Button>
          </div>
        </div>
      </div>

      {/* Why Join Section */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12 text-brand-black">Why Join Our Affiliate Program?</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {/* High Commission Payouts */}
          <Card className="text-center hover:shadow-xl transition-shadow duration-200 border-2 hover:border-brand-blue">
            <CardHeader>
              <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <DollarSign size={32} className="text-white" />
              </div>
              <CardTitle className="text-2xl">High Commission Payouts</CardTitle>
              <CardDescription>Earn competitive commissions on every referral</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-4xl font-bold text-brand-orange mb-4">Up to 30%</div>
              <ul className="text-left space-y-2 text-gray-600">
                <li>• Up to 30% commission on successful referrals</li>
                <li>• Recurring commissions for active users</li>
                <li>• Performance-based bonus rewards</li>
                <li>• No cap on earning potential</li>
              </ul>
            </CardContent>
          </Card>

          {/* Real-Time Tracking */}
          <Card className="text-center hover:shadow-xl transition-shadow duration-200 border-2 hover:border-brand-orange">
            <CardHeader>
              <div className="w-16 h-16 bg-gradient-to-br from-brand-blue to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <BarChart3 size={32} className="text-white" />
              </div>
              <CardTitle className="text-2xl">Real-Time Tracking Dashboard</CardTitle>
              <CardDescription>Monitor clicks, referrals, and payouts transparently</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-4xl font-bold text-brand-blue mb-4">100%</div>
              <ul className="text-left space-y-2 text-gray-600">
                <li>• Real-time analytics and reporting</li>
                <li>• Track clicks, conversions, and earnings</li>
                <li>• Detailed performance insights</li>
                <li>• Mobile-friendly dashboard</li>
              </ul>
            </CardContent>
          </Card>

          {/* Dedicated Support */}
          <Card className="text-center hover:shadow-xl transition-shadow duration-200 border-2 hover:border-purple-500">
            <CardHeader>
              <div className="w-16 h-16 bg-gradient-to-br from-brand-orange to-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users size={32} className="text-white" />
              </div>
              <CardTitle className="text-2xl">Dedicated Affiliate Support</CardTitle>
              <CardDescription>Get personalized help whenever you need it</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-4xl font-bold text-purple-600 mb-4">24/7</div>
              <ul className="text-left space-y-2 text-gray-600">
                <li>• Dedicated affiliate support team</li>
                <li>• Marketing materials and resources</li>
                <li>• Regular webinars and training</li>
                <li>• Priority customer service</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Who Can Join Section */}
      <div className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-brand-black">Who Can Join?</h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Side - Icon List */}
            <div className="space-y-6">
              <div className="flex items-center space-x-4 p-4 bg-white rounded-lg shadow-sm">
                <div className="w-12 h-12 bg-brand-blue/10 rounded-lg flex items-center justify-center">
                  <PenTool size={24} className="text-brand-blue" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Bloggers & Content Creators</h3>
                  <p className="text-gray-600">Share trading insights with your audience</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4 p-4 bg-white rounded-lg shadow-sm">
                <div className="w-12 h-12 bg-brand-orange/10 rounded-lg flex items-center justify-center">
                  <Users size={24} className="text-brand-orange" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Trading Communities</h3>
                  <p className="text-gray-600">Connect your community with opportunities</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4 p-4 bg-white rounded-lg shadow-sm">
                <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center">
                  <MessageSquare size={24} className="text-purple-500" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Influencers & Marketers</h3>
                  <p className="text-gray-600">Monetize your social media presence</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4 p-4 bg-white rounded-lg shadow-sm">
                <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center">
                  <GraduationCap size={24} className="text-green-500" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Financial Educators</h3>
                  <p className="text-gray-600">Help students discover trading opportunities</p>
                </div>
              </div>
            </div>

            {/* Right Side - Illustration */}
            <div className="text-center">
              <div className="bg-gradient-to-br from-brand-blue to-brand-orange rounded-2xl p-8 text-white">
                <TrendingUp size={80} className="mx-auto mb-6" />
                <h3 className="text-2xl font-bold mb-4">Growing Network</h3>
                <p className="mb-6">Join thousands of successful affiliates earning substantial commissions</p>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-3xl font-bold">2,500+</div>
                    <div className="text-sm opacity-75">Active Affiliates</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold">$2M+</div>
                    <div className="text-sm opacity-75">Paid Out</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12 text-brand-black">How It Works</h2>
        
        <div className="flex flex-col md:flex-row items-center justify-center space-y-8 md:space-y-0 md:space-x-8 max-w-4xl mx-auto">
          {/* Step 1 */}
          <div className="text-center flex-1">
            <div className="w-20 h-20 bg-gradient-to-br from-brand-blue to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <PenTool size={32} className="text-white" />
            </div>
            <h3 className="font-bold text-xl mb-4">Sign Up</h3>
            <p className="text-gray-600">Register in minutes and get approved instantly. No fees, no commitments.</p>
          </div>

          <ArrowRight className="text-gray-400 hidden md:block" size={32} />

          {/* Step 2 */}
          <div className="text-center flex-1">
            <div className="w-20 h-20 bg-gradient-to-br from-brand-orange to-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Send size={32} className="text-white" />
            </div>
            <h3 className="font-bold text-xl mb-4">Promote</h3>
            <p className="text-gray-600">Share your unique referral link through your preferred channels and platforms.</p>
          </div>

          <ArrowRight className="text-gray-400 hidden md:block" size={32} />

          {/* Step 3 */}
          <div className="text-center flex-1">
            <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <Coins size={32} className="text-white" />
            </div>
            <h3 className="font-bold text-xl mb-4">Earn</h3>
            <p className="text-gray-600">Get commissions on successful referrals with transparent tracking and fast payouts.</p>
          </div>
        </div>
      </div>

      {/* Benefits Overview */}
      <div className="bg-gradient-to-r from-brand-black to-gray-800 text-white py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Our Affiliate Program?</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-yellow-400 mb-2">30%</div>
              <div className="text-lg font-semibold mb-2">Commission Rate</div>
              <div className="text-sm opacity-75">Industry-leading commission rates</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-400 mb-2">24hrs</div>
              <div className="text-lg font-semibold mb-2">Fast Approval</div>
              <div className="text-sm opacity-75">Quick application processing</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-400 mb-2">$0</div>
              <div className="text-lg font-semibold mb-2">Joining Fee</div>
              <div className="text-sm opacity-75">Completely free to join and start</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-400 mb-2">∞</div>
              <div className="text-lg font-semibold mb-2">Earning Potential</div>
              <div className="text-sm opacity-75">No limits on your earnings</div>
            </div>
          </div>
        </div>
      </div>

      {/* Final CTA Section */}
      <div className="bg-gradient-to-r from-brand-blue to-brand-orange text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">
            Ready to Earn with Make My Trade?
          </h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Join our affiliate program today and start earning commissions from day one. No experience required – we'll provide everything you need to succeed.
          </p>
          <Button className="bg-white text-brand-blue hover:bg-gray-100 font-bold px-12 py-4 rounded-2xl text-lg">
            <UserPlus size={24} className="mr-2" />
            Become an Affiliate Partner Today
          </Button>
          
          <div className="mt-8 text-sm opacity-75">
            Join over 2,500 successful affiliates • $2M+ in commissions paid • 24/7 support
          </div>
        </div>
      </div>
    </div>
  );
}
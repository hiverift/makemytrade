import { useState } from "react";
import { Button } from "../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Checkbox } from "../ui/checkbox";
import { Badge } from "../ui/badge";
import { 
  Users, 
  DollarSign, 
  Share2, 
  Copy,
  CheckCircle,
  TrendingUp,
  Gift
} from "lucide-react";
import { useUser } from "../UserContext";
import { toast } from "sonner@2.0.3";

export function Affiliate() {
  const { user, joinAffiliate } = useUser();
  const [referralCode, setReferralCode] = useState("");
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [isJoining, setIsJoining] = useState(false);

  const handleJoinAffiliate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!acceptTerms) return;

    setIsJoining(true);
    
    // Simulate API call
    setTimeout(() => {
      joinAffiliate(referralCode || undefined);
      setIsJoining(false);
      toast.success("Successfully joined the affiliate program!");
    }, 1500);
  };

  const copyReferralLink = () => {
    if (user?.referralCode) {
      const referralLink = `https://makemytrade.com/ref/${user.referralCode}`;
      navigator.clipboard.writeText(referralLink);
      toast.success("Referral link copied to clipboard!");
    }
  };

  const affiliateStats = {
    totalReferrals: 12,
    activeReferrals: 8,
    totalCommission: 2450.50,
    monthlyCommission: 680.25
  };

  if (user?.affiliateStatus === "joined") {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-brand-black">Affiliate Program</h1>
            <p className="text-gray-600">Track your referrals and earnings</p>
          </div>
          <Badge className="bg-green-100 text-green-800 px-3 py-1">
            <CheckCircle size={16} className="mr-1" />
            Active Member
          </Badge>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-gray-500 flex items-center">
                <Users size={16} className="mr-1" />
                Total Referrals
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-brand-blue">
                {affiliateStats.totalReferrals}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-gray-500 flex items-center">
                <TrendingUp size={16} className="mr-1" />
                Active Referrals
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {affiliateStats.activeReferrals}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-gray-500 flex items-center">
                <DollarSign size={16} className="mr-1" />
                Total Commission
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-brand-orange">
                ${affiliateStats.totalCommission.toLocaleString()}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-gray-500 flex items-center">
                <Gift size={16} className="mr-1" />
                Monthly Earnings
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">
                ${affiliateStats.monthlyCommission.toLocaleString()}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Referral Link */}
        <Card>
          <CardHeader>
            <CardTitle>Your Referral Link</CardTitle>
            <CardDescription>Share this link to earn commissions from new users</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-3">
              <div className="flex-1 p-3 bg-gray-50 rounded-lg border">
                <code className="text-sm">
                  https://makemytrade.com/ref/{user.referralCode}
                </code>
              </div>
              <Button onClick={copyReferralLink} variant="outline">
                <Copy size={16} className="mr-2" />
                Copy
              </Button>
              <Button className="bg-brand-blue hover:bg-brand-blue/90 text-white">
                <Share2 size={16} className="mr-2" />
                Share
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Commission Structure */}
        <Card>
          <CardHeader>
            <CardTitle>Commission Structure</CardTitle>
            <CardDescription>How you earn from referrals</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="w-12 h-12 bg-brand-blue rounded-full flex items-center justify-center mx-auto mb-3">
                  <Users size={24} className="text-white" />
                </div>
                <h4 className="font-semibold mb-2">User Registration</h4>
                <p className="text-2xl font-bold text-brand-blue mb-1">$10</p>
                <p className="text-sm text-gray-600">Per verified signup</p>
              </div>

              <div className="text-center p-4 bg-orange-50 rounded-lg">
                <div className="w-12 h-12 bg-brand-orange rounded-full flex items-center justify-center mx-auto mb-3">
                  <TrendingUp size={24} className="text-white" />
                </div>
                <h4 className="font-semibold mb-2">Trading Activity</h4>
                <p className="text-2xl font-bold text-brand-orange mb-1">15%</p>
                <p className="text-sm text-gray-600">Of platform fees</p>
              </div>

              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Gift size={24} className="text-white" />
                </div>
                <h4 className="font-semibold mb-2">Bonus Rewards</h4>
                <p className="text-2xl font-bold text-green-600 mb-1">Up to $500</p>
                <p className="text-sm text-gray-600">Monthly bonuses</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-brand-black">Affiliate Program</h1>
        <p className="text-gray-600">Earn money by referring traders to our platform</p>
      </div>

      {/* Hero Section */}
      <Card className="bg-gradient-to-r from-brand-blue to-brand-orange text-white">
        <CardContent className="p-8">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl font-bold mb-4">BECOME AN AFFILIATE</h2>
              <p className="text-lg mb-6 opacity-90">
                Join our affiliate program and earn up to $500+ per month by referring new traders to Make My Trade.
              </p>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <CheckCircle size={20} />
                  <span>Earn $10 for each verified signup</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle size={20} />
                  <span>15% commission on platform fees</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle size={20} />
                  <span>Monthly bonus rewards up to $500</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle size={20} />
                  <span>Real-time tracking and analytics</span>
                </div>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-white/10 rounded-lg p-6 backdrop-blur-sm">
                <h3 className="text-xl font-bold mb-2">Potential Monthly Earnings</h3>
                <div className="text-4xl font-bold mb-2">$500+</div>
                <p className="text-sm opacity-75">Based on 10 active referrals</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Join Form */}
      <Card>
        <CardHeader>
          <CardTitle>Join the Affiliate Program</CardTitle>
          <CardDescription>
            Fill out the form below to start earning commissions from referrals
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleJoinAffiliate} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="referral-code">AP Referral (Optional)</Label>
              <Input
                id="referral-code"
                type="text"
                placeholder="Enter referral code if you have one"
                value={referralCode}
                onChange={(e) => setReferralCode(e.target.value)}
                className="h-12"
              />
              <p className="text-sm text-gray-500">
                If someone referred you to the affiliate program, enter their code here.
              </p>
            </div>

            <div className="flex items-start space-x-3">
              <Checkbox
                id="affiliate-terms"
                checked={acceptTerms}
                onCheckedChange={(checked) => setAcceptTerms(checked as boolean)}
                className="mt-1"
              />
              <Label htmlFor="affiliate-terms" className="text-sm leading-relaxed">
                I agree to the{" "}
                <a href="#" className="text-brand-orange hover:text-brand-orange/80">
                  Affiliate Program Terms & Conditions
                </a>{" "}
                and{" "}
                <a href="#" className="text-brand-orange hover:text-brand-orange/80">
                  Commission Structure
                </a>
                . I understand that I will earn commissions based on the activity of users I refer to the platform.
              </Label>
            </div>

            <Button
              type="submit"
              disabled={!acceptTerms || isJoining}
              className="w-full h-12 bg-brand-orange hover:bg-brand-orange/90 text-white disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isJoining ? "Joining..." : "JOIN NOW"}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Benefits */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <DollarSign size={24} className="text-brand-orange" />
              <span>High Commissions</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">
              Earn up to 15% commission on all platform fees generated by your referrals, plus bonus rewards.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp size={24} className="text-brand-blue" />
              <span>Real-time Tracking</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">
              Monitor your referrals and earnings in real-time with detailed analytics and performance metrics.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Share2 size={24} className="text-green-600" />
              <span>Marketing Support</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">
              Get access to marketing materials, banners, and promotional content to help you succeed.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
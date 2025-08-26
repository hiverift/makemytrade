import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Gift, TrendingUp, Users, ArrowLeft, ArrowRight, Zap, Star } from "lucide-react";

interface PromotionsProps {
  onBack?: () => void;
}

const promotionalTestimonials = [
  {
    text: "Welcome bonus gave me a great head start with $100 extra to trade.",
    name: "Amit R.",
    location: "India"
  },
  {
    text: "Referral rewards are amazing – I earned $500 just by inviting friends.",
    name: "Sophia L.",
    location: "Canada"
  },
  {
    text: "Seasonal offers saved me fees and boosted my profits significantly.",
    name: "Rahul S.",
    location: "India"
  },
  {
    text: "Bonus credits helped me test strategies without risking my own money.",
    name: "Emily W.",
    location: "USA"
  },
  {
    text: "Referral system is transparent – I track my earnings in real-time.",
    name: "Jason M.",
    location: "Australia"
  },
  {
    text: "Promotions motivate me to trade more and earn better rewards.",
    name: "Lucas F.",
    location: "Brazil"
  },
  {
    text: "Seasonal campaign discounts helped me save on trading fees.",
    name: "Hiroshi K.",
    location: "Japan"
  },
  {
    text: "Extra trading credits boosted my confidence as a new trader.",
    name: "Nina D.",
    location: "Germany"
  },
  {
    text: "Profits plus referral bonuses = double benefit for me.",
    name: "Ahmed K.",
    location: "UAE"
  },
  {
    text: "Win-win system where both masters and copiers benefit from promotions.",
    name: "Maria P.",
    location: "Spain"
  }
];

export function Promotions({ onBack }: PromotionsProps) {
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
              Exclusive Promotions for Traders & Copiers
            </h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto mb-8">
              Boost your profits with our limited-time offers and rewards. Start earning more today!
            </p>
            <Button className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-8 py-3 rounded-2xl">
              <Gift size={20} className="mr-2" />
              Start Trading Today
            </Button>
          </div>
        </div>
      </div>

      {/* Promotions Cards */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Welcome Bonus */}
          <Card className="text-center hover:shadow-xl transition-shadow duration-200 border-2 hover:border-brand-blue">
            <CardHeader>
              <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Gift size={32} className="text-white" />
              </div>
              <CardTitle className="text-2xl">Welcome Bonus</CardTitle>
              <CardDescription>Get started with extra trading credits</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-3xl font-bold text-brand-orange">Up to $500</div>
              <ul className="text-left space-y-2 text-sm text-gray-600">
                <li>• $100 bonus on first deposit</li>
                <li>• Additional $200 for verified accounts</li>
                <li>• Extra $200 for first successful trade</li>
                <li>• Valid for 30 days</li>
              </ul>
              <Button className="w-full bg-green-500 hover:bg-green-600 text-white">
                Claim Bonus
              </Button>
            </CardContent>
          </Card>

          {/* Referral Rewards */}
          <Card className="text-center hover:shadow-xl transition-shadow duration-200 border-2 hover:border-brand-orange">
            <CardHeader>
              <div className="w-16 h-16 bg-gradient-to-br from-brand-orange to-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users size={32} className="text-white" />
              </div>
              <CardTitle className="text-2xl">Referral Rewards</CardTitle>
              <CardDescription>Earn by inviting friends to trade</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-3xl font-bold text-brand-blue">$50 Per Referral</div>
              <ul className="text-left space-y-2 text-sm text-gray-600">
                <li>• Earn $50 for each successful referral</li>
                <li>• No limit on referrals</li>
                <li>• Track earnings in real-time</li>
                <li>• Instant payout to your wallet</li>
              </ul>
              <Button className="w-full bg-brand-orange hover:bg-brand-orange/90 text-white">
                Start Referring
              </Button>
            </CardContent>
          </Card>

          {/* Seasonal Offers */}
          <Card className="text-center hover:shadow-xl transition-shadow duration-200 border-2 hover:border-purple-500">
            <CardHeader>
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp size={32} className="text-white" />
              </div>
              <CardTitle className="text-2xl">Seasonal Offers</CardTitle>
              <CardDescription>Limited-time special promotions</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-3xl font-bold text-purple-600">50% Off Fees</div>
              <ul className="text-left space-y-2 text-sm text-gray-600">
                <li>• 50% discount on trading fees</li>
                <li>• Free premium features for 3 months</li>
                <li>• Exclusive access to master traders</li>
                <li>• Special holiday bonuses</li>
              </ul>
              <Button className="w-full bg-purple-500 hover:bg-purple-600 text-white">
                View Offers
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* How It Works */}
      <div className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-brand-black">How It Works</h2>
          
          <div className="flex flex-col md:flex-row items-center justify-center space-y-8 md:space-y-0 md:space-x-8 max-w-4xl mx-auto">
            {/* Step 1 */}
            <div className="text-center flex-1">
              <div className="w-16 h-16 bg-brand-blue rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
                1
              </div>
              <h3 className="font-bold mb-2">Sign Up / Connect Account</h3>
              <p className="text-gray-600">Create your account and connect your trading platform</p>
            </div>

            <ArrowRight className="text-gray-400 hidden md:block" size={24} />

            {/* Step 2 */}
            <div className="text-center flex-1">
              <div className="w-16 h-16 bg-brand-orange rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
                2
              </div>
              <h3 className="font-bold mb-2">Choose a Promotion</h3>
              <p className="text-gray-600">Select the promotion that best fits your trading goals</p>
            </div>

            <ArrowRight className="text-gray-400 hidden md:block" size={24} />

            {/* Step 3 */}
            <div className="text-center flex-1">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
                3
              </div>
              <h3 className="font-bold mb-2">Start Trading & Earning</h3>
              <p className="text-gray-600">Begin trading and enjoy your promotional benefits</p>
            </div>
          </div>
        </div>
      </div>

      {/* Highlight Strip */}
      <div className="bg-gradient-to-r from-brand-black to-gray-800 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            <span className="text-yellow-400">"Don't miss out on our limited-time promotions</span> – available for both Masters & Copiers."
          </h2>
          <Button className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-8 py-3 rounded-2xl">
            <Zap size={20} className="mr-2" />
            Join Now & Unlock Rewards
          </Button>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12 text-brand-black">
          What Our Users Say About Promotions
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {promotionalTestimonials.map((testimonial, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-center mb-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-brand-blue to-brand-orange rounded-full flex items-center justify-center text-white text-sm font-bold mr-3">
                    {testimonial.name[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{testimonial.name}</p>
                    <p className="text-xs text-gray-500">{testimonial.location}</p>
                  </div>
                </div>
                <blockquote className="text-sm text-gray-700 italic mb-3">
                  "{testimonial.text}"
                </blockquote>
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={12}
                      className="text-yellow-400 fill-current"
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Closing CTA */}
      <div className="bg-gradient-to-r from-brand-blue to-brand-orange text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Maximize Your Trading Potential?
          </h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Join thousands of traders who are already benefiting from our exclusive promotions and rewards.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-brand-blue hover:bg-gray-100 px-8 py-3 font-bold">
              Connect Trading Account
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-white hover:text-brand-blue px-8 py-3">
              Explore More Offers
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
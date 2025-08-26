import { Button } from "./ui/button";
import { TrendingUp, Users, DollarSign, TrendingDown, Star, Settings } from "lucide-react";
import { useState } from "react";
import { ConnectTradingAccount } from "./ConnectTradingAccount";

export function MasterTraders() {
  const [showConnectModal, setShowConnectModal] = useState(false);

  const traders = [
    {
      id: 1,
      name: "Alex Rodriguez",
      country: "🇺🇸",
      strategy: "Forex Scalping",
      roi: "+34.7%",
      profit: "$45,230",
      maxDrawdown: "-8.2%",
      copiers: 1847,
      rating: 4.9,
      isTop: true
    },
    {
      id: 2,
      name: "Sarah Chen",
      country: "🇸🇬",
      strategy: "Tech Stocks",
      roi: "+28.3%", 
      profit: "$67,890",
      maxDrawdown: "-12.5%",
      copiers: 2156,
      rating: 4.8,
      isTop: true
    },
    {
      id: 3,
      name: "Marco Silva",
      country: "🇧🇷",
      strategy: "Commodity Trading",
      roi: "+22.1%",
      profit: "$38,450",
      maxDrawdown: "-6.8%",
      copiers: 1234,
      rating: 4.7,
      isTop: false
    },
    {
      id: 4,
      name: "Emma Wilson",
      country: "🇬🇧",
      strategy: "Crypto Swing",
      roi: "+41.2%",
      profit: "$52,180",
      maxDrawdown: "-15.3%",
      copiers: 987,
      rating: 4.6,
      isTop: true
    },
    {
      id: 5,
      name: "Yuki Tanaka",
      country: "🇯🇵",
      strategy: "Index Funds",
      roi: "+18.9%",
      profit: "$29,760",
      maxDrawdown: "-4.2%",
      copiers: 2543,
      rating: 4.9,
      isTop: false
    },
    {
      id: 6,
      name: "David Kim",
      country: "🇰🇷",
      strategy: "AI Trading",
      roi: "+36.4%",
      profit: "$71,230",
      maxDrawdown: "-9.1%",
      copiers: 1689,
      rating: 4.8,
      isTop: true
    }
  ];

  const handleCopyTrader = () => {
    setShowConnectModal(true);
  };

  return (
    <>
      <section className="py-16 lg:py-24 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-brand-black mb-4">
              Top <span className="text-brand-blue">Master Traders</span> Leaderboard
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Choose from our verified master traders with proven track records and transparent performance metrics.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {traders.map((trader) => (
              <div 
                key={trader.id}
                className={`bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 relative ${
                  trader.isTop ? 'border-2 border-brand-orange' : ''
                }`}
              >
                {trader.isTop && (
                  <div className="absolute -top-3 left-6 bg-brand-orange text-white px-3 py-1 rounded-full text-xs font-semibold">
                    TOP PERFORMER
                  </div>
                )}

                {/* Trader Info */}
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-brand-blue rounded-full flex items-center justify-center text-white font-semibold">
                    {trader.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <h3 className="font-semibold text-brand-black">{trader.name}</h3>
                      <span className="text-lg">{trader.country}</span>
                    </div>
                    <p className="text-sm text-gray-600">{trader.strategy}</p>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star size={14} className="text-yellow-400 fill-current" />
                    <span className="text-sm font-medium">{trader.rating}</span>
                  </div>
                </div>

                {/* Performance Stats */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="text-center p-3 bg-green-50 rounded-lg">
                    <div className="flex items-center justify-center space-x-1 mb-1">
                      <TrendingUp size={16} className="text-green-600" />
                      <span className="text-xs text-gray-600">ROI</span>
                    </div>
                    <p className="font-bold text-green-600">{trader.roi}</p>
                  </div>

                  <div className="text-center p-3 bg-blue-50 rounded-lg">
                    <div className="flex items-center justify-center space-x-1 mb-1">
                      <DollarSign size={16} className="text-brand-blue" />
                      <span className="text-xs text-gray-600">Profit</span>
                    </div>
                    <p className="font-bold text-brand-blue">{trader.profit}</p>
                  </div>

                  <div className="text-center p-3 bg-red-50 rounded-lg">
                    <div className="flex items-center justify-center space-x-1 mb-1">
                      <TrendingDown size={16} className="text-red-600" />
                      <span className="text-xs text-gray-600">Max DD</span>
                    </div>
                    <p className="font-bold text-red-600">{trader.maxDrawdown}</p>
                  </div>

                  <div className="text-center p-3 bg-orange-50 rounded-lg">
                    <div className="flex items-center justify-center space-x-1 mb-1">
                      <Users size={16} className="text-brand-orange" />
                      <span className="text-xs text-gray-600">Copiers</span>
                    </div>
                    <p className="font-bold text-brand-orange">{trader.copiers.toLocaleString()}</p>
                  </div>
                </div>

                {/* CTA Button */}
                <Button 
                  onClick={handleCopyTrader}
                  className="w-full bg-brand-blue hover:bg-brand-blue/90 text-white"
                >
                  Copy This Master
                </Button>
              </div>
            ))}
          </div>

          <div className="text-center mt-12 space-y-4">
            <Button 
              variant="outline"
              className="border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white px-8 py-3"
            >
              View All Master Traders
            </Button>
            
            {/* Demo Button for Connect Account Flow */}
            <div className="pt-4">
              <Button 
                onClick={() => setShowConnectModal(true)}
                className="bg-brand-orange hover:bg-brand-orange/90 text-white px-6 py-2 text-sm"
                variant="outline"
              >
                <Settings size={16} className="mr-2" />
                Demo: Connect Trading Account
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Connect Trading Account Modal */}
      <ConnectTradingAccount 
        isOpen={showConnectModal} 
        onClose={() => setShowConnectModal(false)} 
      />
    </>
  );
}
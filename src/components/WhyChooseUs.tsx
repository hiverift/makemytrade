import { 
  HandMetal, 
  Smartphone, 
  Globe, 
  BarChart3, 
  Eye, 
  Settings, 
  Shield, 
  Activity, 
  Play 
} from "lucide-react";

export function WhyChooseUs() {
  const features = [
    {
      icon: HandMetal,
      title: "Hands-Free Investing",
      description: "Set it up once and let master traders handle the rest while you focus on other priorities."
    },
    {
      icon: Smartphone,
      title: "Easy-to-Use",
      description: "Intuitive platform designed for beginners and experts alike. Start copying in just a few clicks."
    },
    {
      icon: Globe,
      title: "Access Global Masters",
      description: "Choose from hundreds of verified traders from around the world with different strategies."
    },
    {
      icon: BarChart3,
      title: "Diverse Markets",
      description: "Trade across Forex, Stocks, Commodities, Crypto, and more through our master traders."
    },
    {
      icon: Eye,
      title: "Transparent Stats",
      description: "View detailed performance history, risk metrics, and real-time statistics before copying."
    },
    {
      icon: Settings,
      title: "Custom Copy Settings",
      description: "Control your risk with customizable copy ratios, stop-loss limits, and investment amounts."
    },
    {
      icon: Shield,
      title: "Advanced Risk Management",
      description: "Built-in protection tools including drawdown limits, maximum trade sizes, and portfolio diversification."
    },
    {
      icon: Activity,
      title: "Performance Tracking",
      description: "Monitor your portfolio performance with detailed analytics and profit/loss tracking."
    },
    {
      icon: Play,
      title: "Demo Trading",
      description: "Test strategies with virtual money before committing real capital to any master trader."
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-brand-black mb-4">
            Why Choose <span className="text-brand-blue">Make My Trade</span>?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Everything you need to succeed in copy trading, all in one powerful platform.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div 
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-brand-blue/10 rounded-lg flex items-center justify-center">
                    <IconComponent size={24} className="text-brand-blue" />
                  </div>
                  <h3 className="font-semibold text-brand-black">{feature.title}</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                
                {/* Orange highlight for emphasis */}
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <div className="w-8 h-1 bg-brand-orange rounded-full"></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
import { Button } from "./ui/button";
import { Check, X, TrendingUp, Users, BarChart3 } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface HeroSectionProps {
  onConnectAccount?: () => void;
}

export function HeroSection({ onConnectAccount }: HeroSectionProps) {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-blue-50 to-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Text Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-5xl font-bold leading-tight">
                <span className="text-brand-blue">Make My Trade</span>
                <span className="text-brand-black"> – Unlocking </span>
                <span className="text-brand-orange">Automated Profit</span>
                <span className="text-brand-black"> Opportunities for You</span>
              </h1>
              <p className="text-lg text-gray-600 max-w-lg">
                Experience the power of copy trading with verified master traders. 
                Start earning while they trade, with complete transparency and control.
              </p>
            </div>

            {/* Checklist */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="flex items-center justify-center w-6 h-6 bg-green-100 rounded-full">
                  <Check size={16} className="text-green-600" />
                </div>
                <span className="text-gray-700">Increase income & grow assets</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="flex items-center justify-center w-6 h-6 bg-green-100 rounded-full">
                  <Check size={16} className="text-green-600" />
                </div>
                <span className="text-gray-700">Invest in Stocks, Forex, Gold, etc.</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="flex items-center justify-center w-6 h-6 bg-red-100 rounded-full">
                  <X size={16} className="text-red-600" />
                </div>
                <span className="text-gray-500">No time for research</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="flex items-center justify-center w-6 h-6 bg-red-100 rounded-full">
                  <X size={16} className="text-red-600" />
                </div>
                <span className="text-gray-500">No expertise needed</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={onConnectAccount}
                className="bg-brand-orange hover:bg-brand-orange/90 text-white px-8 py-6 text-lg"
              >
                Get Started Today
              </Button>
              <Button 
                variant="outline" 
                className="border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white px-8 py-6 text-lg"
              >
                Learn More
              </Button>
            </div>
          </div>

          {/* Right Side - Visual */}
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-2xl p-8">
              <div className="space-y-6">
                {/* Master Trader Card */}
                <div className="bg-brand-blue rounded-lg p-4 text-white">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                      <TrendingUp size={20} />
                    </div>
                    <div>
                      <h4 className="font-semibold">Master Trader</h4>
                      <p className="text-sm opacity-90">John Smith</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="opacity-75">ROI</p>
                      <p className="font-bold">+24.5%</p>
                    </div>
                    <div>
                      <p className="opacity-75">Copiers</p>
                      <p className="font-bold">1,247</p>
                    </div>
                  </div>
                </div>

                {/* Connection Arrow */}
                <div className="flex justify-center">
                  <div className="w-8 h-8 bg-brand-orange rounded-full flex items-center justify-center">
                    <div className="w-4 h-0.5 bg-white rounded"></div>
                  </div>
                </div>

                {/* Copier Cards */}
                <div className="grid grid-cols-2 gap-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="bg-gray-50 rounded-lg p-3">
                      <div className="flex items-center space-x-2 mb-2">
                        <div className="w-6 h-6 bg-brand-blue/20 rounded-full flex items-center justify-center">
                          <Users size={12} className="text-brand-blue" />
                        </div>
                        <span className="text-xs font-medium">Copier {i}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <BarChart3 size={12} className="text-green-500" />
                        <span className="text-xs text-green-600">+{12 + i * 2}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
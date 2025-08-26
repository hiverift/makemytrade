import { Button } from "./ui/button";
import { ArrowRight, Copy, TrendingUp, Users, Zap } from "lucide-react";

export function WhatIsCopyTrading() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Text Content */}
          <div className="space-y-6">
            <div className="space-y-4">
              <h2 className="text-3xl lg:text-4xl font-bold text-brand-black">
                What Is <span className="text-brand-blue">Copy Trading</span>?
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Copy trading allows you to automatically replicate the trades of 
                experienced and successful traders. When they buy or sell, your 
                account mirrors their actions in real-time.
              </p>
              <p className="text-gray-600">
                No need to analyze markets, study charts, or make trading decisions. 
                Simply choose a master trader whose strategy aligns with your goals 
                and let their expertise work for you.
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-brand-blue/10 rounded-lg flex items-center justify-center mt-1">
                  <Zap size={16} className="text-brand-blue" />
                </div>
                <div>
                  <h4 className="font-semibold text-brand-black">Instant Automation</h4>
                  <p className="text-sm text-gray-600">Trades execute automatically without any manual intervention</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-brand-blue/10 rounded-lg flex items-center justify-center mt-1">
                  <TrendingUp size={16} className="text-brand-blue" />
                </div>
                <div>
                  <h4 className="font-semibold text-brand-black">Proven Strategies</h4>
                  <p className="text-sm text-gray-600">Follow traders with verified track records and transparent performance</p>
                </div>
              </div>
            </div>

            <Button className="bg-brand-orange hover:bg-brand-orange/90 text-white px-8 py-6">
              Start Copying Now
              <ArrowRight size={20} className="ml-2" />
            </Button>
          </div>

          {/* Right Side - Infographic */}
          <div className="relative">
            <div className="bg-gradient-to-br from-blue-50 to-orange-50 rounded-2xl p-8">
              <div className="space-y-8">
                {/* Master Trader */}
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-brand-blue rounded-2xl mb-4">
                    <TrendingUp size={24} className="text-white" />
                  </div>
                  <h4 className="font-semibold text-brand-black">Master Trader</h4>
                  <p className="text-sm text-gray-600">Makes trading decisions</p>
                </div>

                {/* Arrow Flow */}
                <div className="flex justify-center">
                  <div className="flex flex-col items-center space-y-2">
                    <div className="w-1 h-8 bg-brand-orange rounded-full"></div>
                    <Copy size={20} className="text-brand-orange" />
                    <div className="w-1 h-8 bg-brand-orange rounded-full"></div>
                  </div>
                </div>

                {/* Multiple Copiers */}
                <div className="grid grid-cols-3 gap-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="text-center">
                      <div className="inline-flex items-center justify-center w-12 h-12 bg-brand-orange/20 rounded-xl mb-2">
                        <Users size={16} className="text-brand-orange" />
                      </div>
                      <p className="text-xs font-medium text-gray-700">Copier {i}</p>
                      <p className="text-xs text-gray-500">Auto-follows</p>
                    </div>
                  ))}
                </div>

                {/* Benefits */}
                <div className="bg-white rounded-lg p-4 space-y-2">
                  <h5 className="font-semibold text-brand-black text-center">Synchronized Trading</h5>
                  <div className="flex justify-between text-xs text-gray-600">
                    <span>✓ Real-time copying</span>
                    <span>✓ Risk control</span>
                    <span>✓ Transparent fees</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
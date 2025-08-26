import { AlertTriangle, Shield, Info } from "lucide-react";

export function Disclaimers() {
  return (
    <section className="py-16 bg-brand-black text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <Shield size={32} className="text-brand-orange" />
            <h2 className="text-2xl lg:text-3xl font-bold">Important Disclaimers</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white/5 rounded-xl p-6">
              <AlertTriangle size={24} className="text-brand-orange mx-auto mb-4" />
              <h3 className="font-semibold mb-3">Risk Warning</h3>
              <p className="text-sm text-gray-300 leading-relaxed">
                Trading involves substantial risk of loss. Past performance does not guarantee future results. 
                Only invest money you can afford to lose.
              </p>
            </div>

            <div className="bg-white/5 rounded-xl p-6">
              <Info size={24} className="text-brand-blue mx-auto mb-4" />
              <h3 className="font-semibold mb-3">No Guarantee</h3>
              <p className="text-sm text-gray-300 leading-relaxed">
                Copy trading does not guarantee profits. Master trader performance can vary, 
                and losses may occur even with experienced traders.
              </p>
            </div>

            <div className="bg-white/5 rounded-xl p-6">
              <Shield size={24} className="text-brand-orange mx-auto mb-4" />
              <h3 className="font-semibold mb-3">Regulation</h3>
              <p className="text-sm text-gray-300 leading-relaxed">
                Make My Trade is regulated by financial authorities. 
                All master traders undergo verification and ongoing monitoring.
              </p>
            </div>
          </div>

          <div className="bg-white/10 rounded-xl p-6 text-left max-w-3xl mx-auto">
            <p className="text-sm text-gray-300 leading-relaxed">
              <strong className="text-white">Full Risk Disclosure:</strong> Trading foreign exchange, stocks, commodities, and other financial instruments 
              carries a high level of risk and may not be suitable for all investors. The high degree of leverage 
              can work against you as well as for you. Before deciding to trade, you should carefully consider 
              your investment objectives, level of experience, and risk appetite. There is a possibility that 
              you may sustain a loss of some or all of your initial investment. Past performance is not indicative 
              of future results. Make My Trade Ltd is authorized and regulated by the Financial Conduct Authority (FCA).
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
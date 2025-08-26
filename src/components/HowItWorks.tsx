import { ArrowRight, Link, UserCheck, TrendingUp } from "lucide-react";
import { Button } from "./ui/button";

export function HowItWorks() {
  const steps = [
    {
      number: "1",
      icon: Link,
      title: "Connect Account",
      description: "Link your existing trading account or create a new one with our supported brokers. The setup takes less than 5 minutes."
    },
    {
      number: "2", 
      icon: UserCheck,
      title: "Choose Master Trader",
      description: "Browse verified master traders, review their performance history, and select the strategy that fits your risk profile."
    },
    {
      number: "3",
      icon: TrendingUp,
      title: "Copy Trades & Earn",
      description: "Your account automatically mirrors the master trader's moves. Watch your portfolio grow while they do the work."
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-brand-black mb-4">
            How It <span className="text-brand-blue">Works</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Get started with copy trading in three simple steps. No prior trading experience required.
          </p>
        </div>

        <div className="relative">
          {/* Steps */}
          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <div key={index} className="text-center relative">
                  {/* Step Number */}
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-brand-blue rounded-2xl mb-6 relative z-10">
                    <span className="text-2xl font-bold text-white">{step.number}</span>
                  </div>

                  {/* Icon */}
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-brand-orange/20 rounded-xl mb-4">
                    <IconComponent size={24} className="text-brand-orange" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold text-brand-black mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed max-w-sm mx-auto">
                    {step.description}
                  </p>

                  {/* Arrow (desktop only) */}
                  {index < steps.length - 1 && (
                    <div className="hidden md:block absolute top-8 -right-6 lg:-right-8">
                      <ArrowRight size={32} className="text-brand-orange/60" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Connecting line (desktop only) */}
          <div className="hidden md:block absolute top-8 left-1/6 right-1/6 h-0.5 bg-brand-blue/20 -z-10"></div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <Button className="bg-brand-orange hover:bg-brand-orange/90 text-white px-8 py-6 text-lg">
            Get Started Now
            <ArrowRight size={20} className="ml-2" />
          </Button>
          <p className="text-sm text-gray-500 mt-4">
            No setup fees • Start with as little as $100 • Cancel anytime
          </p>
        </div>
      </div>
    </section>
  );
}
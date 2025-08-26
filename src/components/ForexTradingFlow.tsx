import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Label } from "./ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  ArrowLeft, 
  ArrowRight, 
  TrendingUp, 
  BarChart3, 
  DollarSign, 
  Users, 
  Star,
  CheckCircle,
  ExternalLink,
  Coins,
  Globe,
  Shield,
  Zap,
  Target
} from "lucide-react";

type FlowStep = "platform" | "brokers" | "account-type" | "trading-options" | "actions";
type Platform = "MT4" | "MT5" | "";
type BrokerType = "global" | "crypto";
type AccountType = "demo" | "real" | "";

interface Broker {
  id: string;
  name: string;
  logo: string;
  rating: number;
  minDeposit: string;
  features: string[];
  platforms: ("MT4" | "MT5")[];
  inrSupport: boolean;
  cryptoSupport: boolean;
  copyTrading: boolean;
  description: string;
}

const globalBrokers: Broker[] = [
  {
    id: "exness",
    name: "Exness",
    logo: "🏦",
    rating: 4.8,
    minDeposit: "$1",
    features: ["Instant withdrawals", "Zero commissions", "1:Unlimited leverage"],
    platforms: ["MT4", "MT5"],
    inrSupport: true,
    cryptoSupport: true,
    copyTrading: true,
    description: "Leading global broker with crypto pairs and INR deposits via UPI"
  },
  {
    id: "ic-markets",
    name: "IC Markets",
    logo: "📊",
    rating: 4.7,
    minDeposit: "$200",
    features: ["Raw spreads", "High-speed execution", "Professional platform"],
    platforms: ["MT4", "MT5"],
    inrSupport: true,
    cryptoSupport: true,
    copyTrading: true,
    description: "Australian regulated broker with institutional-grade trading"
  },
  {
    id: "xm",
    name: "XM",
    logo: "🎯",
    rating: 4.6,
    minDeposit: "$5",
    features: ["Welcome bonus", "Educational resources", "24/7 support"],
    platforms: ["MT4", "MT5"],
    inrSupport: true,
    cryptoSupport: false,
    copyTrading: true,
    description: "Trusted broker with comprehensive trading education"
  },
  {
    id: "octafx",
    name: "OctaFX",
    logo: "🌊",
    rating: 4.5,
    minDeposit: "$25",
    features: ["Fast execution", "Crypto CFDs", "Copy trading"],
    platforms: ["MT4", "MT5"],
    inrSupport: true,
    cryptoSupport: true,
    copyTrading: true,
    description: "Popular broker with crypto CFDs and INR support"
  },
  {
    id: "fxtm",
    name: "FXTM (ForexTime)",
    logo: "⏰",
    rating: 4.4,
    minDeposit: "$10",
    features: ["Multiple account types", "Research tools", "Mobile trading"],
    platforms: ["MT4", "MT5"],
    inrSupport: true,
    cryptoSupport: false,
    copyTrading: true,
    description: "Award-winning broker with advanced research tools"
  },
  {
    id: "pepperstone",
    name: "Pepperstone",
    logo: "🌶️",
    rating: 4.6,
    minDeposit: "$200",
    features: ["Smart Trader Tools", "AutoChartist", "TradingView"],
    platforms: ["MT4", "MT5"],
    inrSupport: true,
    cryptoSupport: false,
    copyTrading: false,
    description: "Australian broker with cutting-edge trading technology"
  },
  {
    id: "fbs",
    name: "FBS",
    logo: "🏅",
    rating: 4.3,
    minDeposit: "$1",
    features: ["Huge leverage", "Crypto CFDs", "Loyalty program"],
    platforms: ["MT4", "MT5"],
    inrSupport: true,
    cryptoSupport: true,
    copyTrading: true,
    description: "International broker with crypto CFDs and loyalty rewards"
  },
  {
    id: "admiral-markets",
    name: "Admiral Markets",
    logo: "⚓",
    rating: 4.5,
    minDeposit: "$100",
    features: ["MetaTrader Supreme", "StereoTrader", "Premium analytics"],
    platforms: ["MT4", "MT5"],
    inrSupport: true,
    cryptoSupport: false,
    copyTrading: false,
    description: "Estonian regulated broker with premium trading tools"
  },
  {
    id: "avatrade",
    name: "AvaTrade",
    logo: "🎭",
    rating: 4.4,
    minDeposit: "$100",
    features: ["AvaProtect", "DupliTrade", "Multiple regulators"],
    platforms: ["MT4", "MT5"],
    inrSupport: true,
    cryptoSupport: false,
    copyTrading: true,
    description: "Multi-regulated broker with unique risk protection"
  },
  {
    id: "ig",
    name: "IG",
    logo: "🎲",
    rating: 4.7,
    minDeposit: "$250",
    features: ["Premium platform", "Advanced charting", "Market research"],
    platforms: ["MT4"],
    inrSupport: true,
    cryptoSupport: false,
    copyTrading: false,
    description: "UK's No.1 trading platform with premium features"
  }
];

const tradingInstruments = [
  {
    category: "Forex Pairs",
    icon: Globe,
    instruments: ["EUR/USD", "GBP/INR", "USD/JPY", "AUD/USD", "GBP/USD", "EUR/GBP"],
    description: "Major and minor currency pairs"
  },
  {
    category: "Commodities",
    icon: Target,
    instruments: ["Gold (XAU/USD)", "Silver", "Oil (WTI)", "Oil (Brent)", "Natural Gas"],
    description: "Precious metals and energy commodities"
  },
  {
    category: "Indices",
    icon: BarChart3,
    instruments: ["US30 (Dow Jones)", "NIFTY 50", "S&P 500", "NASDAQ", "FTSE 100"],
    description: "Global stock market indices"
  },
  {
    category: "Crypto CFDs",
    icon: Coins,
    instruments: ["BTC/USD", "ETH/USD", "ADA/USD", "DOT/USD", "LINK/USD"],
    description: "Cryptocurrency contracts for difference"
  }
];

interface ForexTradingFlowProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ForexTradingFlow({ isOpen, onClose }: ForexTradingFlowProps) {
  const [currentStep, setCurrentStep] = useState<FlowStep>("platform");
  const [selectedPlatform, setSelectedPlatform] = useState<Platform>("");
  const [selectedBroker, setSelectedBroker] = useState<Broker | null>(null);
  const [brokerType, setBrokerType] = useState<BrokerType>("global");
  const [accountType, setAccountType] = useState<AccountType>("");

  const handleNext = () => {
    switch (currentStep) {
      case "platform":
        setCurrentStep("brokers");
        break;
      case "brokers":
        setCurrentStep("account-type");
        break;
      case "account-type":
        setCurrentStep("trading-options");
        break;
      case "trading-options":
        setCurrentStep("actions");
        break;
    }
  };

  const handleBack = () => {
    switch (currentStep) {
      case "brokers":
        setCurrentStep("platform");
        break;
      case "account-type":
        setCurrentStep("brokers");
        break;
      case "trading-options":
        setCurrentStep("account-type");
        break;
      case "actions":
        setCurrentStep("trading-options");
        break;
    }
  };

  const getFilteredBrokers = () => {
    return globalBrokers.filter(broker => {
      const platformMatch = broker.platforms.includes(selectedPlatform as "MT4" | "MT5");
      const typeMatch = brokerType === "crypto" ? broker.cryptoSupport : true;
      return platformMatch && typeMatch;
    });
  };

  const getStepTitle = () => {
    switch (currentStep) {
      case "platform":
        return "Choose Trading Platform";
      case "brokers":
        return "Select Your Broker";
      case "account-type":
        return "Choose Account Type";
      case "trading-options":
        return "Trading Instruments";
      case "actions":
        return "Start Trading";
      default:
        return "Forex Trading";
    }
  };

  const getStepDescription = () => {
    switch (currentStep) {
      case "platform":
        return "Select your preferred MetaTrader platform";
      case "brokers":
        return `Choose from top ${brokerType} brokers compatible with ${selectedPlatform}`;
      case "account-type":
        return `Select account type for ${selectedBroker?.name}`;
      case "trading-options":
        return "Explore available trading instruments";
      case "actions":
        return "You're ready to start trading!";
      default:
        return "";
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b p-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-brand-black">{getStepTitle()}</h2>
            <p className="text-gray-600">{getStepDescription()}</p>
          </div>
          <Button variant="ghost" onClick={onClose}>
            ✕
          </Button>
        </div>

        {/* Progress Indicator */}
        <div className="px-6 py-4 border-b bg-gray-50">
          <div className="flex items-center justify-between max-w-2xl mx-auto">
            {["platform", "brokers", "account-type", "trading-options", "actions"].map((step, index) => (
              <div
                key={step}
                className={`flex items-center ${index < 4 ? "flex-1" : ""}`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    step === currentStep
                      ? "bg-brand-blue text-white"
                      : ["platform", "brokers", "account-type", "trading-options", "actions"].indexOf(currentStep) > index
                      ? "bg-green-500 text-white"
                      : "bg-gray-300 text-gray-600"
                  }`}
                >
                  {["platform", "brokers", "account-type", "trading-options", "actions"].indexOf(currentStep) > index ? "✓" : index + 1}
                </div>
                {index < 4 && (
                  <div
                    className={`flex-1 h-1 mx-2 ${
                      ["platform", "brokers", "account-type", "trading-options", "actions"].indexOf(currentStep) > index
                        ? "bg-green-500"
                        : "bg-gray-300"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Step 1: Platform Selection */}
          {currentStep === "platform" && (
            <div className="space-y-6">
              <RadioGroup value={selectedPlatform} onValueChange={(value) => setSelectedPlatform(value as Platform)}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="relative">
                    <div 
                      className={`p-6 rounded-xl border-2 cursor-pointer transition-all ${
                        selectedPlatform === "MT4" 
                          ? "border-brand-blue bg-blue-50" 
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                      onClick={() => setSelectedPlatform("MT4")}
                    >
                      <RadioGroupItem value="MT4" id="mt4" className="absolute top-4 right-4" />
                      <div className="space-y-4">
                        <div className="w-16 h-16 bg-brand-blue rounded-lg flex items-center justify-center">
                          <TrendingUp size={32} className="text-white" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold mb-2">MetaTrader 4</h3>
                          <p className="text-gray-600 mb-4">
                            The world's most popular trading platform with proven reliability and extensive features.
                          </p>
                          <div className="space-y-2">
                            <div className="flex items-center space-x-2 text-sm">
                              <CheckCircle size={16} className="text-green-600" />
                              <span>Expert Advisors (EAs)</span>
                            </div>
                            <div className="flex items-center space-x-2 text-sm">
                              <CheckCircle size={16} className="text-green-600" />
                              <span>Advanced charting</span>
                            </div>
                            <div className="flex items-center space-x-2 text-sm">
                              <CheckCircle size={16} className="text-green-600" />
                              <span>Copy trading support</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="relative">
                    <div 
                      className={`p-6 rounded-xl border-2 cursor-pointer transition-all ${
                        selectedPlatform === "MT5" 
                          ? "border-brand-blue bg-blue-50" 
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                      onClick={() => setSelectedPlatform("MT5")}
                    >
                      <RadioGroupItem value="MT5" id="mt5" className="absolute top-4 right-4" />
                      <div className="space-y-4">
                        <div className="w-16 h-16 bg-brand-orange rounded-lg flex items-center justify-center">
                          <BarChart3 size={32} className="text-white" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold mb-2">MetaTrader 5</h3>
                          <p className="text-gray-600 mb-4">
                            Next-generation platform with enhanced features, more timeframes, and advanced tools.
                          </p>
                          <div className="space-y-2">
                            <div className="flex items-center space-x-2 text-sm">
                              <CheckCircle size={16} className="text-green-600" />
                              <span>More timeframes</span>
                            </div>
                            <div className="flex items-center space-x-2 text-sm">
                              <CheckCircle size={16} className="text-green-600" />
                              <span>Advanced order types</span>
                            </div>
                            <div className="flex items-center space-x-2 text-sm">
                              <CheckCircle size={16} className="text-green-600" />
                              <span>Economic calendar</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </RadioGroup>
            </div>
          )}

          {/* Step 2: Broker Selection */}
          {currentStep === "brokers" && (
            <div className="space-y-6">
              <Tabs value={brokerType} onValueChange={(value) => setBrokerType(value as BrokerType)}>
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="global">Global Brokers</TabsTrigger>
                  <TabsTrigger value="crypto">Crypto Trading</TabsTrigger>
                </TabsList>

                <TabsContent value="global" className="space-y-4">
                  <div className="grid gap-4">
                    {getFilteredBrokers().map((broker) => (
                      <Card 
                        key={broker.id}
                        className={`cursor-pointer transition-all hover:shadow-lg ${
                          selectedBroker?.id === broker.id ? "ring-2 ring-brand-blue" : ""
                        }`}
                        onClick={() => setSelectedBroker(broker)}
                      >
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between">
                            <div className="flex items-start space-x-4">
                              <div className="text-4xl">{broker.logo}</div>
                              <div className="flex-1">
                                <div className="flex items-center space-x-3 mb-2">
                                  <h3 className="text-lg font-bold">{broker.name}</h3>
                                  <div className="flex items-center space-x-1">
                                    <Star size={16} className="text-yellow-500 fill-current" />
                                    <span className="text-sm font-medium">{broker.rating}</span>
                                  </div>
                                  {broker.inrSupport && (
                                    <Badge variant="outline" className="text-green-600">INR Support</Badge>
                                  )}
                                </div>
                                <p className="text-gray-600 mb-3">{broker.description}</p>
                                <div className="flex flex-wrap gap-2 mb-3">
                                  {broker.features.map((feature, index) => (
                                    <Badge key={index} variant="secondary" className="text-xs">
                                      {feature}
                                    </Badge>
                                  ))}
                                </div>
                                <div className="flex items-center space-x-4 text-sm text-gray-600">
                                  <span>Min Deposit: {broker.minDeposit}</span>
                                  <span>Platforms: {broker.platforms.join(", ")}</span>
                                  {broker.copyTrading && (
                                    <Badge className="bg-brand-orange text-white">Copy Trading</Badge>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="crypto" className="space-y-4">
                  <div className="grid gap-4">
                    {getFilteredBrokers().filter(broker => broker.cryptoSupport).map((broker) => (
                      <Card 
                        key={broker.id}
                        className={`cursor-pointer transition-all hover:shadow-lg ${
                          selectedBroker?.id === broker.id ? "ring-2 ring-brand-blue" : ""
                        }`}
                        onClick={() => setSelectedBroker(broker)}
                      >
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between">
                            <div className="flex items-start space-x-4">
                              <div className="text-4xl">{broker.logo}</div>
                              <div className="flex-1">
                                <div className="flex items-center space-x-3 mb-2">
                                  <h3 className="text-lg font-bold">{broker.name}</h3>
                                  <div className="flex items-center space-x-1">
                                    <Star size={16} className="text-yellow-500 fill-current" />
                                    <span className="text-sm font-medium">{broker.rating}</span>
                                  </div>
                                  <Badge className="bg-purple-100 text-purple-800">Crypto CFDs</Badge>
                                  <Badge variant="outline" className="text-green-600">UPI Deposits</Badge>
                                </div>
                                <p className="text-gray-600 mb-3">{broker.description}</p>
                                <div className="flex flex-wrap gap-2 mb-3">
                                  {broker.features.map((feature, index) => (
                                    <Badge key={index} variant="secondary" className="text-xs">
                                      {feature}
                                    </Badge>
                                  ))}
                                </div>
                                <div className="flex items-center space-x-4 text-sm text-gray-600">
                                  <span>Min Deposit: {broker.minDeposit}</span>
                                  <span>Platforms: {broker.platforms.join(", ")}</span>
                                  {broker.copyTrading && (
                                    <Badge className="bg-brand-orange text-white">Copy Trading</Badge>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          )}

          {/* Step 3: Account Type */}
          {currentStep === "account-type" && selectedBroker && (
            <div className="space-y-6">
              <RadioGroup value={accountType} onValueChange={(value) => setAccountType(value as AccountType)}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="relative">
                    <div 
                      className={`p-6 rounded-xl border-2 cursor-pointer transition-all ${
                        accountType === "demo" 
                          ? "border-brand-blue bg-blue-50" 
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                      onClick={() => setAccountType("demo")}
                    >
                      <RadioGroupItem value="demo" id="demo" className="absolute top-4 right-4" />
                      <div className="space-y-4">
                        <div className="w-16 h-16 bg-green-500 rounded-lg flex items-center justify-center">
                          <Shield size={32} className="text-white" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold mb-2">Demo Account</h3>
                          <p className="text-gray-600 mb-4">
                            Practice trading with virtual money. Perfect for learning and testing strategies.
                          </p>
                          <div className="space-y-2">
                            <div className="flex items-center space-x-2 text-sm">
                              <CheckCircle size={16} className="text-green-600" />
                              <span>$10,000 virtual balance</span>
                            </div>
                            <div className="flex items-center space-x-2 text-sm">
                              <CheckCircle size={16} className="text-green-600" />
                              <span>Real market conditions</span>
                            </div>
                            <div className="flex items-center space-x-2 text-sm">
                              <CheckCircle size={16} className="text-green-600" />
                              <span>No risk involved</span>
                            </div>
                            <div className="flex items-center space-x-2 text-sm">
                              <CheckCircle size={16} className="text-green-600" />
                              <span>Free forever</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="relative">
                    <div 
                      className={`p-6 rounded-xl border-2 cursor-pointer transition-all ${
                        accountType === "real" 
                          ? "border-brand-blue bg-blue-50" 
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                      onClick={() => setAccountType("real")}
                    >
                      <RadioGroupItem value="real" id="real" className="absolute top-4 right-4" />
                      <div className="space-y-4">
                        <div className="w-16 h-16 bg-brand-orange rounded-lg flex items-center justify-center">
                          <DollarSign size={32} className="text-white" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold mb-2">Real Account</h3>
                          <p className="text-gray-600 mb-4">
                            Trade with real money and earn actual profits. Multiple deposit methods available.
                          </p>
                          <div className="space-y-2">
                            <div className="flex items-center space-x-2 text-sm">
                              <CheckCircle size={16} className="text-green-600" />
                              <span>Min deposit: {selectedBroker.minDeposit}</span>
                            </div>
                            <div className="flex items-center space-x-2 text-sm">
                              <CheckCircle size={16} className="text-green-600" />
                              <span>UPI/Bank/Wallet deposits</span>
                            </div>
                            <div className="flex items-center space-x-2 text-sm">
                              <CheckCircle size={16} className="text-green-600" />
                              <span>Real profit potential</span>
                            </div>
                            <div className="flex items-center space-x-2 text-sm">
                              <CheckCircle size={16} className="text-green-600" />
                              <span>Instant withdrawals</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </RadioGroup>
            </div>
          )}

          {/* Step 4: Trading Options */}
          {currentStep === "trading-options" && (
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {tradingInstruments.map((category, index) => {
                  const Icon = category.icon;
                  return (
                    <Card key={index} className="hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <CardTitle className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-brand-blue/10 rounded-lg flex items-center justify-center">
                            <Icon size={20} className="text-brand-blue" />
                          </div>
                          <span>{category.category}</span>
                        </CardTitle>
                        <CardDescription>{category.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          {category.instruments.map((instrument, idx) => (
                            <div key={idx} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                              <span className="text-sm font-medium">{instrument}</span>
                              <TrendingUp size={16} className="text-green-500" />
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 5: Actions */}
          {currentStep === "actions" && selectedBroker && (
            <div className="space-y-6">
              <div className="text-center space-y-4">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle size={40} className="text-green-600" />
                </div>
                <h3 className="text-2xl font-bold">You're All Set!</h3>
                <p className="text-gray-600 max-w-md mx-auto">
                  Your trading setup is complete. Choose how you want to proceed with {selectedBroker.name}.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <Card className="text-center p-6 hover:shadow-lg transition-shadow cursor-pointer">
                  <div className="w-16 h-16 bg-brand-blue rounded-lg flex items-center justify-center mx-auto mb-4">
                    <TrendingUp size={32} className="text-white" />
                  </div>
                  <h4 className="font-bold mb-2">Start Trading</h4>
                  <p className="text-sm text-gray-600 mb-4">
                    Begin manual trading with your selected instruments
                  </p>
                  <Button className="w-full bg-brand-blue hover:bg-brand-blue/90">
                    <ExternalLink size={16} className="mr-2" />
                    Open {selectedPlatform}
                  </Button>
                </Card>

                {selectedBroker.copyTrading && (
                  <Card className="text-center p-6 hover:shadow-lg transition-shadow cursor-pointer">
                    <div className="w-16 h-16 bg-brand-orange rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Users size={32} className="text-white" />
                    </div>
                    <h4 className="font-bold mb-2">Copy Trading</h4>
                    <p className="text-sm text-gray-600 mb-4">
                      Automatically copy successful traders' strategies
                    </p>
                    <Button className="w-full bg-brand-orange hover:bg-brand-orange/90">
                      <Users size={16} className="mr-2" />
                      Browse Masters
                    </Button>
                  </Card>
                )}

                <Card className="text-center p-6 hover:shadow-lg transition-shadow cursor-pointer">
                  <div className="w-16 h-16 bg-green-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <DollarSign size={32} className="text-white" />
                  </div>
                  <h4 className="font-bold mb-2">Manage Funds</h4>
                  <p className="text-sm text-gray-600 mb-4">
                    Deposit funds or withdraw your profits
                  </p>
                  <Button variant="outline" className="w-full">
                    <Zap size={16} className="mr-2" />
                    Wallet Options
                  </Button>
                </Card>
              </div>

              {/* Account Summary */}
              <Card className="bg-gray-50">
                <CardHeader>
                  <CardTitle>Your Trading Setup Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-4 gap-4 text-center">
                    <div>
                      <p className="text-sm text-gray-600">Platform</p>
                      <p className="font-bold">{selectedPlatform}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Broker</p>
                      <p className="font-bold">{selectedBroker.name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Account Type</p>
                      <p className="font-bold capitalize">{accountType}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Min Deposit</p>
                      <p className="font-bold">{selectedBroker.minDeposit}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-white border-t p-6 flex items-center justify-between">
          <div className="flex space-x-3">
            {currentStep !== "platform" && (
              <Button variant="outline" onClick={handleBack}>
                <ArrowLeft size={16} className="mr-2" />
                Back
              </Button>
            )}
          </div>
          
          <div className="flex space-x-3">
            {currentStep !== "actions" && (
              <Button
                onClick={handleNext}
                disabled={
                  (currentStep === "platform" && !selectedPlatform) ||
                  (currentStep === "brokers" && !selectedBroker) ||
                  (currentStep === "account-type" && !accountType)
                }
                className="bg-brand-orange hover:bg-brand-orange/90 text-white"
              >
                Continue
                <ArrowRight size={16} className="ml-2" />
              </Button>
            )}
            {currentStep === "actions" && (
              <Button onClick={onClose} className="bg-brand-blue hover:bg-brand-blue/90 text-white">
                Complete Setup
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
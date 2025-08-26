import { useState } from "react";
import { Button } from "../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Building2, Plus, Settings, TrendingUp, AlertCircle, Globe, BarChart3, Target, Zap } from "lucide-react";
import { useUser } from "../UserContext";
import { ConnectTradingAccount } from "../ConnectTradingAccount";
import { ForexTradingFlow } from "../ForexTradingFlow";

export function TradingAccounts() {
  const { user, tradingAccounts } = useUser();
  const [showConnectModal, setShowConnectModal] = useState(false);
  const [showForexFlow, setShowForexFlow] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "inactive":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "master":
        return "bg-brand-blue text-white";
      case "copier":
        return "bg-brand-orange text-white";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-brand-black">Trading Accounts</h1>
          <p className="text-gray-600">Manage your connected trading accounts and explore forex trading</p>
        </div>
        <div className="flex space-x-3">
          <Button
            onClick={() => setShowForexFlow(true)}
            variant="outline"
            className="border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white"
          >
            <Globe size={20} className="mr-2" />
            Forex Trading
          </Button>
          <Button
            onClick={() => setShowConnectModal(true)}
            className="bg-brand-orange hover:bg-brand-orange/90 text-white"
          >
            <Plus size={20} className="mr-2" />
            Connect Account
          </Button>
        </div>
      </div>

      {/* Forex Trading Quick Access */}
      <Card className="bg-gradient-to-r from-brand-blue to-brand-orange text-white">
        <CardContent className="p-6">
          <div className="grid md:grid-cols-2 gap-6 items-center">
            <div>
              <h3 className="text-xl font-bold mb-3">Start Forex Trading Today</h3>
              <p className="mb-4 opacity-90">
                Access global forex markets with MT4/MT5 platforms. Trade currencies, commodities, indices, and crypto CFDs with trusted brokers.
              </p>
              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="text-center">
                  <Globe size={24} className="mx-auto mb-1" />
                  <p className="text-xs">150+ Instruments</p>
                </div>
                <div className="text-center">
                  <BarChart3 size={24} className="mx-auto mb-1" />
                  <p className="text-xs">MT4/MT5 Support</p>
                </div>
                <div className="text-center">
                  <Target size={24} className="mx-auto mb-1" />
                  <p className="text-xs">Copy Trading</p>
                </div>
              </div>
              <Button
                onClick={() => setShowForexFlow(true)}
                className="bg-white text-brand-blue hover:bg-gray-100"
              >
                <Zap size={16} className="mr-2" />
                Explore Forex Trading
              </Button>
            </div>
            <div className="hidden md:block">
              <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                <h4 className="font-bold mb-3">Popular Brokers</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>🏦 Exness</span>
                    <Badge className="bg-white/20 text-white">INR Support</Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>📊 IC Markets</span>
                    <Badge className="bg-white/20 text-white">Crypto CFDs</Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>🎯 XM Global</span>
                    <Badge className="bg-white/20 text-white">$5 Min</Badge>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {tradingAccounts.length === 0 ? (
        <Card className="text-center py-12">
          <CardContent className="space-y-4">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto">
              <Building2 size={32} className="text-gray-400" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-brand-black mb-2">No Account Connected</h3>
              <p className="text-gray-600 mb-6">
                Connect your first trading account to start copy trading or sharing your strategies.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button
                  onClick={() => setShowConnectModal(true)}
                  className="bg-brand-orange hover:bg-brand-orange/90 text-white"
                >
                  Connect Trading Account
                </Button>
                <Button
                  onClick={() => setShowForexFlow(true)}
                  variant="outline"
                  className="border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white"
                >
                  Start Forex Trading
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {tradingAccounts.map((account) => (
            <Card key={account.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{account.accountName}</CardTitle>
                  <div className="flex space-x-2">
                    <Badge className={getTypeColor(account.type)}>
                      {account.type.toUpperCase()}
                    </Badge>
                    <Badge variant="outline" className={getStatusColor(account.status)}>
                      {account.status.toUpperCase()}
                    </Badge>
                  </div>
                </div>
                <CardDescription>
                  {account.brokerName} • {account.accountType}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Account ID</p>
                    <p className="font-medium">{account.accountId}</p>
                  </div>
                  {account.balance && (
                    <div>
                      <p className="text-sm text-gray-500">Balance</p>
                      <p className="font-medium">${account.balance.toLocaleString()}</p>
                    </div>
                  )}
                </div>

                {account.status === "pending" && (
                  <div className="flex items-center space-x-2 p-3 bg-yellow-50 rounded-lg">
                    <AlertCircle size={16} className="text-yellow-600" />
                    <p className="text-sm text-yellow-800">
                      Account verification is in progress. This may take 1-2 business days.
                    </p>
                  </div>
                )}

                <div className="flex space-x-2 pt-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    <Settings size={16} className="mr-2" />
                    Settings
                  </Button>
                  {account.type === "master" && (
                    <Button variant="outline" size="sm" className="flex-1">
                      <TrendingUp size={16} className="mr-2" />
                      Stats
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Account Type Info */}
      <div className="grid md:grid-cols-2 gap-6 mt-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-brand-blue/10 rounded-lg flex items-center justify-center">
                <TrendingUp size={20} className="text-brand-blue" />
              </div>
              <span>Master Account</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">
              Share your trading strategies and earn commissions when others copy your trades.
            </p>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Earn up to 30% commission from copiers</li>
              <li>• Build your trading reputation</li>
              <li>• Access advanced analytics</li>
              <li>• Set custom risk parameters</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-brand-orange/10 rounded-lg flex items-center justify-center">
                <Building2 size={20} className="text-brand-orange" />
              </div>
              <span>Copier Account</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">
              Automatically copy trades from successful master traders with proven track records.
            </p>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Copy from verified master traders</li>
              <li>• Automated trade execution</li>
              <li>• Custom risk management</li>
              <li>• Real-time performance tracking</li>
            </ul>
          </CardContent>
        </Card>
      </div>

      <ConnectTradingAccount
        isOpen={showConnectModal}
        onClose={() => setShowConnectModal(false)}
      />

      <ForexTradingFlow
        isOpen={showForexFlow}
        onClose={() => setShowForexFlow(false)}
      />
    </div>
  );
}
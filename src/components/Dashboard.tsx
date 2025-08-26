import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { 
  Building2,
  DollarSign,
  UserPlus,
  User,
  Bell,
  Coins
} from "lucide-react";
import { useUser } from "./UserContext";
import { TradingAccounts } from "./dashboard/TradingAccounts";
import { Finance } from "./dashboard/Finance";
import { Affiliate } from "./dashboard/Affiliate";
import { MyProfile } from "./dashboard/MyProfile";

type DashboardSection = "trading-accounts" | "finance" | "affiliate" | "profile";

interface DashboardProps {
  initialSection?: DashboardSection;
  onSectionChange?: (section: DashboardSection) => void;
}

export function Dashboard({ initialSection = "trading-accounts", onSectionChange }: DashboardProps) {
  const { user } = useUser();
  const [activeSection, setActiveSection] = useState<DashboardSection>(initialSection);

  useEffect(() => {
    if (initialSection) {
      setActiveSection(initialSection);
    }
  }, [initialSection]);

  const handleSectionChange = (section: DashboardSection) => {
    setActiveSection(section);
    if (onSectionChange) {
      onSectionChange(section);
    }
  };

  const sidebarItems = [
    {
      id: "trading-accounts" as const,
      label: "Trading Accounts",
      icon: Building2,
      active: activeSection === "trading-accounts"
    },
    {
      id: "finance" as const,
      label: "Finance",
      icon: DollarSign,
      active: activeSection === "finance"
    },
    {
      id: "affiliate" as const,
      label: "Affiliate",
      icon: UserPlus,
      active: activeSection === "affiliate"
    },
    {
      id: "profile" as const,
      label: "My Profile",
      icon: User,
      active: activeSection === "profile"
    }
  ];

  const renderContent = () => {
    switch (activeSection) {
      case "trading-accounts":
        return <TradingAccounts />;
      case "finance":
        return <Finance />;
      case "affiliate":
        return <Affiliate />;
      case "profile":
        return <MyProfile />;
      default:
        return <TradingAccounts />;
    }
  };

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        {/* Sidebar - Always Visible */}
        <aside className="w-64 bg-white border-r border-gray-200 min-h-screen">
          {/* Sidebar Header */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <Avatar className="w-12 h-12">
                <AvatarImage src={user.avatar} />
                <AvatarFallback className="bg-brand-blue text-white">
                  {user.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h3 className="font-semibold text-brand-black">{user.name}</h3>
                <div className="flex items-center space-x-1 mt-1">
                  <Coins size={14} className="text-brand-blue" />
                  <span className="text-sm text-gray-600">{user.tradePoints.toLocaleString()} Points</span>
                </div>
              </div>
            </div>
            
            {/* Verification Status */}
            <div className="mt-3">
              {user.isVerified ? (
                <Badge className="bg-green-100 text-green-800 text-xs">
                  ✓ Verified Account
                </Badge>
              ) : (
                <Badge variant="outline" className="text-yellow-600 border-yellow-300 text-xs">
                  ⚠ Not Verified
                </Badge>
              )}
            </div>
          </div>

          {/* Navigation */}
          <nav className="p-4 space-y-2">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => handleSectionChange(item.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                    item.active
                      ? "bg-brand-blue text-white"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  <Icon size={20} />
                  <span className="font-medium">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Quick Stats */}
          <div className="p-4 border-t border-gray-200 mt-auto">
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Account Type</span>
                <Badge variant="outline" className="text-xs">
                  {user.accountType ? user.accountType.toUpperCase() : "None"}
                </Badge>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Affiliate Status</span>
                <Badge variant="outline" className="text-xs">
                  {user.affiliateStatus === "joined" ? "ACTIVE" : "INACTIVE"}
                </Badge>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
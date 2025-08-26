import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { Badge } from "./ui/badge";
import { Menu, X, ChevronDown, Bell, Coins, Building2, DollarSign, UserPlus, User, LogOut, Globe, Shield } from "lucide-react";
import { useState } from "react";
import { useUser } from "./UserContext";
import { useAdmin } from "./AdminContext";
import { ForexTradingFlow } from "./ForexTradingFlow";

interface HeaderProps {
  onNavigateToAuth?: () => void;
  onNavigateToSection?: (section: string) => void;
  onNavigateToPage?: (page: string) => void;
  onNavigateToAdmin?: () => void;
}

export function Header({ onNavigateToAuth, onNavigateToSection, onNavigateToPage, onNavigateToAdmin }: HeaderProps) {
  const { user, isLoggedIn, logout } = useUser();
  const { adminUser, isAdminLoggedIn } = useAdmin();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showForexFlow, setShowForexFlow] = useState(false);

  const marketingMenuItems = [
    { label: "About Us", id: "about" },
    { label: "Testimonials", id: "testimonials" },
    { label: "Promotions", id: "promotions" },
    { label: "Affiliate", id: "affiliate" },
    { label: "Contact Us", id: "contact" },
    { label: "Admin", id: "admin" }
  ];

  const handleLogout = () => {
    logout();
    setIsMenuOpen(false);
  };

  const handleNavigateToSection = (section: string) => {
    if (onNavigateToSection) {
      onNavigateToSection(section);
    }
    setIsMenuOpen(false);
  };

  const handleNavigateToPage = (page: string) => {
    if (page === "admin") {
      // Special handling for admin page
      if (onNavigateToAdmin) {
        onNavigateToAdmin();
      }
    } else if (onNavigateToPage) {
      onNavigateToPage(page);
    }
    setIsMenuOpen(false);
  };

  const handleNavigateToAdmin = () => {
    if (onNavigateToAdmin) {
      onNavigateToAdmin();
    }
    setIsMenuOpen(false);
  };

  // Check if user should see admin access in user dropdown (for logged-in users)
  const shouldShowAdminAccess = () => {
    // Show admin access if:
    // 1. User is already logged in as admin
    // 2. User email contains admin keywords (demo purposes)
    // 3. User has admin role or permissions
    if (isAdminLoggedIn) return true;
    
    if (user?.email) {
      const adminKeywords = ['admin', 'support', 'manager', 'staff'];
      return adminKeywords.some(keyword => user.email.toLowerCase().includes(keyword));
    }
    
    return false;
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-white shadow-sm border-b">
        <div className="container mx-auto px-4">
          <div className="flex h-20 items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div 
                className="text-2xl font-bold cursor-pointer"
                onClick={() => onNavigateToPage && onNavigateToPage("home")}
              >
                <span className="text-brand-blue">Make</span>
                <span className="text-brand-black"> My </span>
                <span className="text-brand-blue">Trade</span>
              </div>
            </div>

            {/* Desktop Navigation - Always show for both logged in and logged out */}
            <nav className="hidden lg:flex items-center space-x-6">
              {marketingMenuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavigateToPage(item.id)}
                  className={`text-sm transition-colors ${
                    item.id === "admin" 
                      ? "text-red-600 hover:text-red-700 font-medium" 
                      : "text-gray-700 hover:text-brand-blue"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Right Side Content */}
            <div className="flex items-center space-x-4">
              {isLoggedIn ? (
                <>
                  {/* Forex Trading Quick Access */}
                  <div className="hidden lg:block">
                    <Button
                      onClick={() => setShowForexFlow(true)}
                      variant="outline"
                      size="sm"
                      className="border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white"
                    >
                      <Globe size={16} className="mr-2" />
                      Forex Trading
                    </Button>
                  </div>

                  {/* Notifications & Points */}
                  <div className="hidden lg:flex items-center space-x-3">
                    <Button variant="ghost" size="sm" className="relative">
                      <Bell size={20} className="text-gray-600" />
                      <Badge className="absolute -top-1 -right-1 bg-brand-orange text-white text-xs w-5 h-5 rounded-full flex items-center justify-center p-0">
                        3
                      </Badge>
                    </Button>
                    
                    <div className="flex items-center space-x-2 px-3 py-2 bg-blue-50 rounded-lg">
                      <Coins size={16} className="text-brand-blue" />
                      <span className="text-sm font-medium text-brand-blue">
                        {user?.tradePoints.toLocaleString()} Points
                      </span>
                    </div>
                  </div>

                  {/* User Dropdown */}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="flex items-center space-x-3 p-2">
                        <Avatar className="w-8 h-8">
                          <AvatarImage src={user?.avatar} />
                          <AvatarFallback className="bg-brand-blue text-white">
                            {user?.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div className="hidden lg:block text-left">
                          <p className="font-medium text-brand-black text-sm">{user?.name}</p>
                        </div>
                        <ChevronDown size={16} className="text-gray-400" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56">
                      <div className="px-3 py-2">
                        <p className="font-medium">{user?.name}</p>
                        <p className="text-sm text-gray-500">{user?.email}</p>
                      </div>
                      <DropdownMenuSeparator />
                      
                      {/* Admin Access in Dropdown - Only for authorized users */}
                      {shouldShowAdminAccess() && (
                        <>
                          <DropdownMenuItem onClick={handleNavigateToAdmin} className="text-red-600">
                            <Shield size={16} className="mr-2" />
                            Admin Portal (Authorized)
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                        </>
                      )}
                      
                      <DropdownMenuItem onClick={() => setShowForexFlow(true)}>
                        <Globe size={16} className="mr-2" />
                        Forex Trading
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleNavigateToSection("trading-accounts")}>
                        <Building2 size={16} className="mr-2" />
                        Trading Accounts
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleNavigateToSection("finance")}>
                        <DollarSign size={16} className="mr-2" />
                        Finance
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleNavigateToSection("affiliate")}>
                        <UserPlus size={16} className="mr-2" />
                        Affiliate
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleNavigateToSection("profile")}>
                        <User size={16} className="mr-2" />
                        My Profile
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={handleLogout} className="text-red-600">
                        <LogOut size={16} className="mr-2" />
                        Log Out
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </>
              ) : (
                <>
                  {/* Login/Signup Button - When logged out */}
                  <div className="hidden lg:block">
                    <Button 
                      onClick={onNavigateToAuth}
                      className="bg-brand-orange hover:bg-brand-orange/90 text-white px-6"
                    >
                      Login / Signup
                    </Button>
                  </div>
                </>
              )}

              {/* Mobile Menu Button */}
              <button
                className="lg:hidden p-2"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="lg:hidden pb-4">
              <nav className="flex flex-col space-y-3">
                {isLoggedIn ? (
                  <>
                    {/* Mobile - Logged In Menu */}
                    <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={user?.avatar} />
                        <AvatarFallback className="bg-brand-blue text-white">
                          {user?.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-brand-black">{user?.name}</p>
                        <p className="text-sm text-gray-500">{user?.tradePoints.toLocaleString()} Points</p>
                      </div>
                    </div>
                    
                    {/* Mobile menu items for logged in users */}
                    {marketingMenuItems.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => handleNavigateToPage(item.id)}
                        className={`text-sm transition-colors py-2 text-left ${
                          item.id === "admin" 
                            ? "text-red-600 hover:text-red-700 font-medium" 
                            : "text-gray-700 hover:text-brand-blue"
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                    
                    {/* Admin Access in Mobile - Only for authorized users */}
                    {shouldShowAdminAccess() && (
                      <Button 
                        variant="ghost" 
                        onClick={handleNavigateToAdmin}
                        className="justify-start text-red-600"
                      >
                        <Shield size={16} className="mr-2" />
                        Admin Portal (Authorized)
                      </Button>
                    )}
                    
                    <Button 
                      variant="ghost" 
                      onClick={() => setShowForexFlow(true)}
                      className="justify-start text-brand-blue"
                    >
                      <Globe size={16} className="mr-2" />
                      Forex Trading
                    </Button>
                    <Button 
                      variant="ghost" 
                      onClick={() => handleNavigateToSection("trading-accounts")}
                      className="justify-start"
                    >
                      <Building2 size={16} className="mr-2" />
                      Trading Accounts
                    </Button>
                    <Button 
                      variant="ghost" 
                      onClick={() => handleNavigateToSection("finance")}
                      className="justify-start"
                    >
                      <DollarSign size={16} className="mr-2" />
                      Finance
                    </Button>
                    <Button 
                      variant="ghost" 
                      onClick={() => handleNavigateToSection("affiliate")}
                      className="justify-start"
                    >
                      <UserPlus size={16} className="mr-2" />
                      Affiliate
                    </Button>
                    <Button 
                      variant="ghost" 
                      onClick={() => handleNavigateToSection("profile")}
                      className="justify-start"
                    >
                      <User size={16} className="mr-2" />
                      My Profile
                    </Button>
                    <Button 
                      variant="ghost" 
                      onClick={handleLogout}
                      className="justify-start text-red-600"
                    >
                      <LogOut size={16} className="mr-2" />
                      Log Out
                    </Button>
                  </>
                ) : (
                  <>
                    {/* Mobile - Logged Out Menu */}
                    {marketingMenuItems.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => handleNavigateToPage(item.id)}
                        className={`text-sm transition-colors py-2 text-left ${
                          item.id === "admin" 
                            ? "text-red-600 hover:text-red-700 font-medium" 
                            : "text-gray-700 hover:text-brand-blue"
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                    <Button 
                      onClick={onNavigateToAuth}
                      className="bg-brand-orange hover:bg-brand-orange/90 text-white w-full mt-4"
                    >
                      Login / Signup
                    </Button>
                  </>
                )}
              </nav>
            </div>
          )}
        </div>
      </header>

      <ForexTradingFlow
        isOpen={showForexFlow}
        onClose={() => setShowForexFlow(false)}
      />
    </>
  );
}
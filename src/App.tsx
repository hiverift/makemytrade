import { useState } from "react";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { WhatIsCopyTrading } from "./components/WhatIsCopyTrading";
import { WhyChooseUs } from "./components/WhyChooseUs";
import { HowItWorks } from "./components/HowItWorks";
import { MasterTraders } from "./components/MasterTraders";
import { EarningsForMasters } from "./components/EarningsForMasters";
import { Disclaimers } from "./components/Disclaimers";
import { Footer } from "./components/Footer";
import { LoginRegister } from "./components/LoginRegister";
import { Dashboard } from "./components/Dashboard";
import { Testimonials } from "./components/Testimonials";
import { Promotions } from "./components/Promotions";
import { AffiliateProgram } from "./components/AffiliateProgram";
import { AboutUs } from "./components/AboutUs";
import { Contact } from "./components/Contact";
import { AdminLogin } from "./components/admin/AdminLogin";
import { AdminDashboard } from "./components/admin/AdminDashboard";
import { UserProvider, useUser } from "./components/UserContext";
import { AdminProvider, useAdmin } from "./components/AdminContext";
import { Toaster } from "./components/ui/sonner";

type DashboardSection = "trading-accounts" | "finance" | "affiliate" | "profile";
type PageType = "home" | "about" | "testimonials" | "promotions" | "affiliate" | "contact" | "auth" | "dashboard" | "admin" | "admin-login" | "terms" | "privacy" | "risk-disclaimer" | "wepoint-agreement" | "affiliate-agreement" | "faq";

function AppContent() {
  const { isLoggedIn } = useUser();
  const { isAdminLoggedIn } = useAdmin();
  const [currentPage, setCurrentPage] = useState<PageType>("home");
  const [dashboardSection, setDashboardSection] = useState<DashboardSection>("trading-accounts");

  const navigateToAuth = () => setCurrentPage("auth");
  const navigateToHome = () => setCurrentPage("home");
  const navigateToAdmin = () => {
    if (isAdminLoggedIn) {
      setCurrentPage("admin");
    } else {
      setCurrentPage("admin-login");
    }
  };
  
  const navigateToPage = (page: string) => {
    if (page === "home") {
      setCurrentPage("home");
    } else if (page === "about") {
      setCurrentPage("about");
    } else if (page === "testimonials") {
      setCurrentPage("testimonials");
    } else if (page === "promotions") {
      setCurrentPage("promotions");
    } else if (page === "affiliate") {
      setCurrentPage("affiliate");
    } else if (page === "contact") {
      setCurrentPage("contact");
    } else if (page === "admin") {
      // Handle admin page routing
      navigateToAdmin();
    } else if (page === "terms" || page === "privacy" || page === "risk-disclaimer" || page === "wepoint-agreement" || page === "affiliate-agreement" || page === "faq") {
      setCurrentPage(page as PageType);
    }
  };

  const handleNavigateToSection = (section: string) => {
    // Convert section string to DashboardSection type
    switch (section) {
      case "trading-accounts":
        setDashboardSection("trading-accounts");
        break;
      case "finance":
        setDashboardSection("finance");
        break;
      case "affiliate":
        setDashboardSection("affiliate");
        break;
      case "profile":
        setDashboardSection("profile");
        break;
      default:
        setDashboardSection("trading-accounts");
    }
    setCurrentPage("dashboard");
  };

  // Admin routes
  if (currentPage === "admin-login") {
    return <AdminLogin onBack={navigateToHome} />;
  }

  if (currentPage === "admin" && isAdminLoggedIn) {
    return <AdminDashboard />;
  }

  // If user is logged in and trying to access dashboard or section
  if (isLoggedIn && (currentPage === "dashboard" || currentPage === "auth")) {
    return (
      <div className="min-h-screen bg-white">
        <Header 
          onNavigateToAuth={navigateToAuth} 
          onNavigateToSection={handleNavigateToSection}
          onNavigateToPage={navigateToPage}
          onNavigateToAdmin={navigateToAdmin}
        />
        <Dashboard 
          initialSection={dashboardSection}
          onSectionChange={setDashboardSection}
        />
        {/* Footer for logged-in dashboard users */}
        <Footer onNavigateToPage={navigateToPage} />
      </div>
    );
  }

  // Handle different page routes
  switch (currentPage) {
    case "auth":
      return <LoginRegister onBack={navigateToHome} />;
      
    case "testimonials":
      return (
        <div className="min-h-screen bg-white">
          <Header 
            onNavigateToAuth={navigateToAuth} 
            onNavigateToPage={navigateToPage}
            onNavigateToAdmin={navigateToAdmin}
          />
          <Testimonials onBack={navigateToHome} />
          <Footer onNavigateToPage={navigateToPage} />
        </div>
      );
      
    case "promotions":
      return (
        <div className="min-h-screen bg-white">
          <Header 
            onNavigateToAuth={navigateToAuth} 
            onNavigateToPage={navigateToPage}
            onNavigateToAdmin={navigateToAdmin}
          />
          <Promotions onBack={navigateToHome} />
          <Footer onNavigateToPage={navigateToPage} />
        </div>
      );
      
    case "affiliate":
      return (
        <div className="min-h-screen bg-white">
          <Header 
            onNavigateToAuth={navigateToAuth} 
            onNavigateToPage={navigateToPage}
            onNavigateToAdmin={navigateToAdmin}
          />
          <AffiliateProgram onBack={navigateToHome} />
          <Footer onNavigateToPage={navigateToPage} />
        </div>
      );
      
    case "about":
      return (
        <div className="min-h-screen bg-white">
          <Header 
            onNavigateToAuth={navigateToAuth} 
            onNavigateToPage={navigateToPage}
            onNavigateToAdmin={navigateToAdmin}
          />
          <AboutUs onBack={navigateToHome} />
          <Footer onNavigateToPage={navigateToPage} />
        </div>
      );

    case "contact":
      return (
        <div className="min-h-screen bg-white">
          <Header 
            onNavigateToAuth={navigateToAuth} 
            onNavigateToPage={navigateToPage}
            onNavigateToAdmin={navigateToAdmin}
          />
          <Contact onBack={navigateToHome} />
          <Footer onNavigateToPage={navigateToPage} />
        </div>
      );

    case "terms":
    case "privacy":
    case "risk-disclaimer":
    case "wepoint-agreement":
    case "affiliate-agreement":
    case "faq":
      return (
        <div className="min-h-screen bg-white">
          <Header 
            onNavigateToAuth={navigateToAuth} 
            onNavigateToPage={navigateToPage}
            onNavigateToAdmin={navigateToAdmin}
          />
          <div className="container mx-auto px-4 py-16">
            <div className="max-w-4xl mx-auto">
              <h1 className="text-4xl font-bold mb-6 text-brand-black">
                {currentPage === "terms" && "Terms of Use"}
                {currentPage === "privacy" && "Privacy Policy"}
                {currentPage === "risk-disclaimer" && "Risk Disclaimer"}
                {currentPage === "wepoint-agreement" && "Agreement for the use of WePoint"}
                {currentPage === "affiliate-agreement" && "Affiliate Agreement"}
                {currentPage === "faq" && "Frequently Asked Questions"}
              </h1>
              <div className="prose max-w-none">
                <p className="text-gray-600">
                  This page is under construction. Legal documents and FAQ content will be available soon.
                </p>
              </div>
            </div>
          </div>
          <Footer onNavigateToPage={navigateToPage} />
        </div>
      );

    default:
      // Default: show marketing site (home)
      return (
        <div className="min-h-screen bg-white">
          <Header 
            onNavigateToAuth={navigateToAuth} 
            onNavigateToPage={navigateToPage}
            onNavigateToAdmin={navigateToAdmin}
          />
          <main>
            <HeroSection onConnectAccount={navigateToAuth} />
            <WhatIsCopyTrading />
            <WhyChooseUs />
            <HowItWorks />
            <MasterTraders />
            <EarningsForMasters />
            <Disclaimers />
          </main>
          <Footer onNavigateToPage={navigateToPage} />
        </div>
      );
  }
}

export default function App() {
  return (
    <UserProvider>
      <AdminProvider>
        <AppContent />
        <Toaster position="top-right" />
      </AdminProvider>
    </UserProvider>
  );
}
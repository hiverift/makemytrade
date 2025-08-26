import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { Mail, Phone, MapPin } from "lucide-react";

interface FooterProps {
  onNavigateToPage?: (page: string) => void;
}

export function Footer({ onNavigateToPage }: FooterProps) {
  const handleNavigateToPage = (page: string) => {
    if (onNavigateToPage) {
      onNavigateToPage(page);
    }
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1 - Contact */}
          <div>
            <h3 className="font-bold text-lg mb-6">Contact</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Phone size={16} className="text-brand-orange" />
                <a 
                  href="tel:+18555943886" 
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  +1 8555 94 3886
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={16} className="text-brand-orange" />
                <a 
                  href="mailto:support@wecopytrade.com" 
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  support@wecopytrade.com
                </a>
              </div>
            </div>
          </div>

          {/* Column 2 - Branches */}
          <div>
            <h3 className="font-bold text-lg mb-6">Branches</h3>
            <div className="space-y-6">
              {/* Canadian Entity */}
              <div>
                <h4 className="font-semibold text-brand-blue mb-2">WeCopy Fintech Inc.</h4>
                <div className="text-sm text-gray-300 space-y-1">
                  <p>Reg. No.: 765924709</p>
                  <div className="flex items-start space-x-2">
                    <MapPin size={14} className="text-brand-orange mt-1 flex-shrink-0" />
                    <p>420 - 744 West Hastings St, Vancouver, BC, V6C 1A5</p>
                  </div>
                </div>
              </div>

              {/* UK Entity */}
              <div>
                <h4 className="font-semibold text-brand-blue mb-2">WECOPY FINTECH LTD</h4>
                <div className="text-sm text-gray-300 space-y-1">
                  <p>Reg. No.: 14905703</p>
                  <div className="flex items-start space-x-2">
                    <MapPin size={14} className="text-brand-orange mt-1 flex-shrink-0" />
                    <p>71-75 Shelton Street, Covent Garden, London, WC2H 9JQ</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Column 3 - Legal */}
          <div>
            <h3 className="font-bold text-lg mb-6">Legal</h3>
            <div className="space-y-3">
              <button 
                onClick={() => handleNavigateToPage("terms")}
                className="block text-gray-300 hover:text-white transition-colors text-left"
              >
                Terms Of Use
              </button>
              <button 
                onClick={() => handleNavigateToPage("privacy")}
                className="block text-gray-300 hover:text-white transition-colors text-left"
              >
                Privacy Policy
              </button>
              <button 
                onClick={() => handleNavigateToPage("risk-disclaimer")}
                className="block text-gray-300 hover:text-white transition-colors text-left"
              >
                Risk Disclaimer
              </button>
              <button 
                onClick={() => handleNavigateToPage("wepoint-agreement")}
                className="block text-gray-300 hover:text-white transition-colors text-left"
              >
                Agreement for the use of WePoint
              </button>
              <button 
                onClick={() => handleNavigateToPage("affiliate-agreement")}
                className="block text-gray-300 hover:text-white transition-colors text-left"
              >
                Affiliate Agreement
              </button>
            </div>
          </div>

          {/* Column 4 - Corporate */}
          <div>
            <h3 className="font-bold text-lg mb-6">Corporate</h3>
            <div className="space-y-3">
              <button 
                onClick={() => handleNavigateToPage("about")}
                className="block text-gray-300 hover:text-white transition-colors text-left"
              >
                About Us
              </button>
              <button 
                onClick={() => handleNavigateToPage("faq")}
                className="block text-gray-300 hover:text-white transition-colors text-left"
              >
                FAQs
              </button>
            </div>

            {/* Newsletter Signup */}
            <div className="mt-6">
              <h4 className="font-semibold mb-3">Stay Updated</h4>
              <div className="flex flex-col space-y-2">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="px-3 py-2 bg-gray-800 border border-gray-700 rounded text-sm text-white placeholder-gray-400 focus:outline-none focus:border-brand-blue"
                />
                <Button 
                  size="sm"
                  className="bg-brand-orange hover:bg-brand-orange/90 text-white"
                >
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-gray-700" />

        {/* Bottom Row */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-center md:text-left">
            <p className="text-gray-400 text-sm">
              © 2025 WeCopy Fintech Inc. All rights reserved.
            </p>
          </div>
          
          <div className="flex items-center space-x-6">
            {/* Social Links */}
            <div className="flex items-center space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                </svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/>
                </svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
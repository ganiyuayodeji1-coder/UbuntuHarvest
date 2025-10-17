import { Phone, Mail, MapPin } from "lucide-react";
import ubuntuLogo from "@assets/image_1757259535778.png";

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer className="bg-earth-gray text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <img 
                src={ubuntuLogo} 
                alt="Ubuntu Harvests Logo" 
                className="w-20 h-20 object-contain"
                data-testid="img-footer-logo"
              />
              <div>
                <h3 className="text-xl font-bold" data-testid="text-footer-brand">Ubuntu Harvests</h3>
                <p className="text-sm opacity-75" data-testid="text-footer-tagline">Ethical Agriculture Export</p>
              </div>
            </div>
            <p className="text-sm opacity-75 leading-relaxed" data-testid="text-footer-description">
              Connecting Nigerian farmers to global markets through ethical sourcing, sustainability, and shared prosperity.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4" data-testid="text-footer-quick-links">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button 
                  onClick={() => scrollToSection('home')}
                  className="opacity-75 hover:opacity-100 transition-opacity"
                  data-testid="link-footer-home"
                >
                  Home
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('trade')}
                  className="opacity-75 hover:opacity-100 transition-opacity"
                  data-testid="link-footer-trade"
                >
                  Trade
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('community')}
                  className="opacity-75 hover:opacity-100 transition-opacity"
                  data-testid="link-footer-community"
                >
                  Community
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('sustainability')}
                  className="opacity-75 hover:opacity-100 transition-opacity"
                  data-testid="link-footer-sustainability"
                >
                  Sustainability
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="opacity-75 hover:opacity-100 transition-opacity"
                  data-testid="link-footer-contact"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4" data-testid="text-footer-products">Our Products</h4>
            <ul className="space-y-2 text-sm">
              <li className="opacity-75" data-testid="text-footer-product-hibiscus">Premium Hibiscus</li>
              <li className="opacity-75" data-testid="text-footer-product-sesame">High-Grade Sesame Seeds</li>
              <li className="opacity-75" data-testid="text-footer-product-cashew">Premium Cashew Nuts</li>
              <li className="opacity-75" data-testid="text-footer-product-ginger">Fresh Ginger Root</li>
              <li className="opacity-75" data-testid="text-footer-product-palm">Future: Palm Oil</li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4" data-testid="text-footer-contact-info">Contact Info</h4>
            <div className="space-y-2 text-sm">
              <p className="opacity-75 flex items-center" data-testid="text-footer-nigeria-address">
                <MapPin className="w-4 h-4 mr-2" />
                Nigeria: Ojoo, Oyo State
              </p>
              <p className="opacity-75 flex items-center" data-testid="text-footer-uk-address">
                <MapPin className="w-4 h-4 mr-2" />
                UK: Swansea, Wales
              </p>
              <p className="opacity-75 flex items-center" data-testid="text-footer-phone-nigeria">
                <Phone className="w-4 h-4 mr-2" />
                +234 816 507 3846
              </p>
              <p className="opacity-75 flex items-center" data-testid="text-footer-phone-uk">
                <Phone className="w-4 h-4 mr-2" />
                +44 7401324679
              </p>
              <p className="opacity-75 flex items-center" data-testid="text-footer-email">
                <Mail className="w-4 h-4 mr-2" />
                ubuntuharvests@gmail.com
              </p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-600 mt-8 pt-8 text-center">
          <p className="text-sm opacity-75" data-testid="text-footer-copyright">
            © 2024 Ubuntu Harvests. All rights reserved. | "I am because we are" - Ubuntu Philosophy
          </p>
          <div className="mt-4 text-xs opacity-75" data-testid="text-footer-company-registration">
            <p>UBUNTU HARVESTS LTD</p>
            <p>Registered in England and Wales</p>
            <p>Company No. 16793791</p>
            <p>Registered Office: Swansea, United Kingdom</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { useState } from "react";
import { Menu, X } from "lucide-react";
import ubuntuLogo from "@assets/image_1756048083656.png";

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-3">
            <img 
              src={ubuntuLogo} 
              alt="Ubuntu Harvests Logo" 
              className="w-12 h-12 md:w-16 md:h-16 object-cover rounded-full"
              data-testid="img-ubuntu-logo"
            />
            <div className="hidden md:block">
              <h1 className="text-2xl font-bold text-ubuntu-green">Ubuntu Harvests</h1>
              <p className="text-xs text-earth-gray">Shared Prosperity Through Ethical Agriculture</p>
            </div>
            <div className="md:hidden">
              <h1 className="text-lg font-bold text-ubuntu-green">Ubuntu Harvests</h1>
            </div>
          </div>
          
          <div className="hidden md:flex space-x-8">
            <button 
              onClick={() => scrollToSection('home')}
              className="text-earth-gray hover:text-ubuntu-green transition-colors duration-200 font-medium"
              data-testid="nav-home"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('trade')}
              className="text-earth-gray hover:text-ubuntu-green transition-colors duration-200 font-medium"
              data-testid="nav-trade"
            >
              Trade
            </button>
            <button 
              onClick={() => scrollToSection('community')}
              className="text-earth-gray hover:text-ubuntu-green transition-colors duration-200 font-medium"
              data-testid="nav-community"
            >
              Community
            </button>
            <button 
              onClick={() => scrollToSection('sustainability')}
              className="text-earth-gray hover:text-ubuntu-green transition-colors duration-200 font-medium"
              data-testid="nav-sustainability"
            >
              Sustainability
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="text-earth-gray hover:text-ubuntu-green transition-colors duration-200 font-medium"
              data-testid="nav-contact"
            >
              Contact
            </button>
          </div>

          <button 
            className="md:hidden text-earth-gray"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        
        {isMobileMenuOpen && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col space-y-2">
              <button 
                onClick={() => scrollToSection('home')}
                className="block py-2 text-earth-gray hover:text-ubuntu-green text-left"
                data-testid="nav-home-mobile"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('trade')}
                className="block py-2 text-earth-gray hover:text-ubuntu-green text-left"
                data-testid="nav-trade-mobile"
              >
                Trade
              </button>
              <button 
                onClick={() => scrollToSection('community')}
                className="block py-2 text-earth-gray hover:text-ubuntu-green text-left"
                data-testid="nav-community-mobile"
              >
                Community
              </button>
              <button 
                onClick={() => scrollToSection('sustainability')}
                className="block py-2 text-earth-gray hover:text-ubuntu-green text-left"
                data-testid="nav-sustainability-mobile"
              >
                Sustainability
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="block py-2 text-earth-gray hover:text-ubuntu-green text-left"
                data-testid="nav-contact-mobile"
              >
                Contact
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

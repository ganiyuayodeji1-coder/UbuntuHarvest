import { Handshake, Leaf, Shield, Globe } from "lucide-react";

export default function UbuntuPhilosophy() {
  return (
    <div className="py-16 bg-ubuntu-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-earth-gray mb-6" data-testid="text-ubuntu-title">
            The Ubuntu Philosophy
          </h2>
          <p className="text-xl text-earth-gray max-w-3xl mx-auto leading-relaxed" data-testid="text-ubuntu-description">
            "I am because we are" - Ubuntu represents humanity, community, and shared prosperity. 
            This African philosophy guides everything we do, from supporting smallholder farmers 
            to building sustainable supply chains that benefit everyone.
          </p>
        </div>
        
        <div className="grid md:grid-cols-4 gap-8">
          <div className="text-center p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-200">
            <div className="w-16 h-16 bg-ubuntu-green rounded-full flex items-center justify-center mx-auto mb-4">
              <Handshake className="text-white text-2xl w-8 h-8" />
            </div>
            <h3 className="text-lg font-semibold text-earth-gray mb-2" data-testid="text-ethical-sourcing-title">
              Ethical Sourcing
            </h3>
            <p className="text-earth-gray" data-testid="text-ethical-sourcing-description">
              Your produce comes from trusted Nigerian farmers under fair trade standards and transparent partnerships.
            </p>
          </div>
          
          <div className="text-center p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-200">
            <div className="w-16 h-16 bg-ubuntu-green rounded-full flex items-center justify-center mx-auto mb-4">
              <Leaf className="text-white text-2xl w-8 h-8" />
            </div>
            <h3 className="text-lg font-semibold text-earth-gray mb-2" data-testid="text-sustainability-title">
              Sustainability
            </h3>
            <p className="text-earth-gray" data-testid="text-sustainability-description">
              Environmental care and sustainable farming practices at every step
            </p>
          </div>
          
          <div className="text-center p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-200">
            <div className="w-16 h-16 bg-ubuntu-green rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="text-white text-2xl w-8 h-8" />
            </div>
            <h3 className="text-lg font-semibold text-earth-gray mb-2" data-testid="text-zero-child-labor-title">
              Zero Child Labour
            </h3>
            <p className="text-earth-gray" data-testid="text-zero-child-labor-description">
              Committed to ethical labor practices and community development
            </p>
          </div>
          
          <div className="text-center p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-200">
            <div className="w-16 h-16 bg-ubuntu-green rounded-full flex items-center justify-center mx-auto mb-4">
              <Globe className="text-white text-2xl w-8 h-8" />
            </div>
            <h3 className="text-lg font-semibold text-earth-gray mb-2" data-testid="text-direct-trade-title">
              Direct Trade
            </h3>
            <p className="text-earth-gray" data-testid="text-direct-trade-description">
              Empowering African farmers with fair access to UK, European (Netherlands, Spain, Germany, France), US, and global markets while supporting the SDGs for inclusive growth and sustainable supply chains.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

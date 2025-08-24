import { Tag, Route, Sprout } from "lucide-react";
import { useState } from "react";

export default function TradeSection() {
  const [selectedProduct, setSelectedProduct] = useState<string>("");

  const openPriceModal = (product: string) => {
    setSelectedProduct(product);
    const modal = document.getElementById('price-modal');
    if (modal) {
      modal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    }
  };

  return (
    <div className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-earth-gray mb-6" data-testid="text-trade-title">
            Premium Nigerian Crops
          </h2>
          <p className="text-xl text-earth-gray max-w-3xl mx-auto" data-testid="text-trade-description">
            Direct from trusted farmers to global markets. Each product represents our commitment to 
            quality, sustainability, and ethical partnerships.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {/* Hibiscus */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300">
            <img 
              src="https://images.unsplash.com/photo-1544197150-b99a580bb7a8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400" 
              alt="Dried hibiscus petals for tea and export" 
              className="w-full h-48 object-cover"
              data-testid="img-hibiscus" 
            />
            <div className="p-6">
              <h3 className="text-2xl font-bold text-hibiscus-red mb-4" data-testid="text-hibiscus-title">
                Hibiscus
              </h3>
              <p className="text-earth-gray mb-4 leading-relaxed" data-testid="text-hibiscus-description">
                Premium dried hibiscus petals sourced from Nigeria's finest farms. Rich in antioxidants 
                and vitamin C, perfect for teas, beverages, and health supplements.
              </p>
              <div className="mb-6">
                <h4 className="font-semibold text-earth-gray mb-2">Uses:</h4>
                <ul className="text-sm text-earth-gray space-y-1">
                  <li>• Herbal teas and beverages</li>
                  <li>• Natural food coloring</li>
                  <li>• Health supplements</li>
                  <li>• Culinary applications</li>
                </ul>
              </div>
              <button 
                onClick={() => openPriceModal('Hibiscus')}
                className="w-full bg-hibiscus-red hover:bg-red-700 text-white py-3 rounded-lg font-semibold transition-colors duration-200"
                data-testid="button-ask-price-hibiscus"
              >
                Ask for Price
              </button>
            </div>
          </div>

          {/* Sesame Seeds */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300">
            <img 
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400" 
              alt="White sesame seeds ready for export" 
              className="w-full h-48 object-cover"
              data-testid="img-sesame" 
            />
            <div className="p-6">
              <h3 className="text-2xl font-bold text-ubuntu-brown mb-4" data-testid="text-sesame-title">
                Sesame Seeds
              </h3>
              <p className="text-earth-gray mb-4 leading-relaxed" data-testid="text-sesame-description">
                High-quality sesame seeds with superior oil content and nutty flavor. 
                Perfect for oil production, tahini, and culinary applications worldwide.
              </p>
              <div className="mb-6">
                <h4 className="font-semibold text-earth-gray mb-2">Uses:</h4>
                <ul className="text-sm text-earth-gray space-y-1">
                  <li>• Sesame oil production</li>
                  <li>• Tahini and spreads</li>
                  <li>• Bakery and confectionery</li>
                  <li>• Asian cuisine applications</li>
                </ul>
              </div>
              <button 
                onClick={() => openPriceModal('Sesame Seeds')}
                className="w-full bg-ubuntu-brown hover:bg-yellow-700 text-white py-3 rounded-lg font-semibold transition-colors duration-200"
                data-testid="button-ask-price-sesame"
              >
                Ask for Price
              </button>
            </div>
          </div>

          {/* Cashew Nuts */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300">
            <img 
              src="https://images.unsplash.com/photo-1553006590-2de4e5fb6bff?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400" 
              alt="Raw cashew nuts for processing and export" 
              className="w-full h-48 object-cover"
              data-testid="img-cashew" 
            />
            <div className="p-6">
              <h3 className="text-2xl font-bold text-ubuntu-green mb-4" data-testid="text-cashew-title">
                Cashew Nuts
              </h3>
              <p className="text-earth-gray mb-4 leading-relaxed" data-testid="text-cashew-description">
                Premium raw cashew nuts with exceptional taste and quality. 
                Carefully processed and graded to meet international standards for global markets.
              </p>
              <div className="mb-6">
                <h4 className="font-semibold text-earth-gray mb-2">Uses:</h4>
                <ul className="text-sm text-earth-gray space-y-1">
                  <li>• Direct consumption (snacks)</li>
                  <li>• Cashew butter and spreads</li>
                  <li>• Confectionery and desserts</li>
                  <li>• Vegan and health foods</li>
                </ul>
              </div>
              <button 
                onClick={() => openPriceModal('Cashew Nuts')}
                className="w-full bg-ubuntu-green hover:bg-green-700 text-white py-3 rounded-lg font-semibold transition-colors duration-200"
                data-testid="button-ask-price-cashew"
              >
                Ask for Price
              </button>
            </div>
          </div>
        </div>

        {/* Why Choose Ubuntu Harvest */}
        <div className="bg-ubuntu-cream rounded-2xl p-8">
          <h3 className="text-3xl font-bold text-earth-gray text-center mb-8" data-testid="text-why-choose-title">
            Why Buy Directly from Ubuntu Harvest?
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-ubuntu-green rounded-full flex items-center justify-center mx-auto mb-4">
                <Tag className="text-white text-2xl w-8 h-8" />
              </div>
              <h4 className="text-xl font-semibold text-earth-gray mb-3" data-testid="text-ethical-sourcing-benefit-title">
                Ethical Sourcing
              </h4>
              <p className="text-earth-gray" data-testid="text-ethical-sourcing-benefit-description">
                Direct partnerships with trusted Nigerian farmers ensuring fair trade and quality control
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-ubuntu-green rounded-full flex items-center justify-center mx-auto mb-4">
                <Route className="text-white text-2xl w-8 h-8" />
              </div>
              <h4 className="text-xl font-semibold text-earth-gray mb-3" data-testid="text-traceability-title">
                Full Traceability
              </h4>
              <p className="text-earth-gray" data-testid="text-traceability-description">
                Complete supply chain transparency from farm to your facility
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-ubuntu-green rounded-full flex items-center justify-center mx-auto mb-4">
                <Sprout className="text-white text-2xl w-8 h-8" />
              </div>
              <h4 className="text-xl font-semibold text-earth-gray mb-3" data-testid="text-sustainability-benefit-title">
                Sustainability
              </h4>
              <p className="text-earth-gray" data-testid="text-sustainability-benefit-description">
                Environmentally conscious farming practices that protect ecosystems
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

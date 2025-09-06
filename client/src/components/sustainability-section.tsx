import { Leaf, Network, Recycle, Factory, CheckCircle, Users, UserCheck, Sprout, Lightbulb } from "lucide-react";

export default function SustainabilitySection() {
  return (
    <div className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-earth-gray mb-6" data-testid="text-sustainability-title">
            Sustainability & Ethical Practices
          </h2>
          <p className="text-xl text-earth-gray max-w-4xl mx-auto" data-testid="text-sustainability-description">
            Our commitment to environmental stewardship and community development drives every aspect of our operations
          </p>
        </div>

        {/* Sustainable Farming Initiatives */}
        <div className="mb-16">
          <div className="bg-ubuntu-cream rounded-2xl p-8">
            <h3 className="text-3xl font-bold text-earth-gray mb-6 text-center" data-testid="text-farming-initiatives-title">
              Sustainable Farming Initiatives
            </h3>
            <p className="text-lg text-earth-gray mb-8 text-center max-w-4xl mx-auto" data-testid="text-farming-initiatives-quote">
              "We are advancing organic and sustainable farming across Africa by expanding hibiscus and sesame networks, 
              supporting cashew processing, and piloting sustainable palm plantations."
            </p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="w-12 h-12 bg-ubuntu-green rounded-full flex items-center justify-center mb-4">
                  <Leaf className="text-white w-6 h-6" />
                </div>
                <h4 className="font-semibold text-earth-gray mb-2" data-testid="text-organic-farming-title">
                  Organic Farming
                </h4>
                <p className="text-sm text-earth-gray" data-testid="text-organic-farming-description">
                  Expanding organic hibiscus and sesame farming networks
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="w-12 h-12 bg-ubuntu-green rounded-full flex items-center justify-center mb-4">
                  <Network className="text-white w-6 h-6" />
                </div>
                <h4 className="font-semibold text-earth-gray mb-2" data-testid="text-agroforestry-title">
                  Agroforestry
                </h4>
                <p className="text-sm text-earth-gray" data-testid="text-agroforestry-description">
                  Piloting projects for soil and water management
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="w-12 h-12 bg-ubuntu-green rounded-full flex items-center justify-center mb-4">
                  <Recycle className="text-white w-6 h-6" />
                </div>
                <h4 className="font-semibold text-earth-gray mb-2" data-testid="text-eco-inputs-title">
                  Eco-friendly Inputs
                </h4>
                <p className="text-sm text-earth-gray" data-testid="text-eco-inputs-description">
                  Reducing dependency on imports through local innovations
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="w-12 h-12 bg-ubuntu-green rounded-full flex items-center justify-center mb-4">
                  <Factory className="text-white w-6 h-6" />
                </div>
                <h4 className="font-semibold text-earth-gray mb-2" data-testid="text-cashew-processing-title">
                  Cashew Processing
                </h4>
                <p className="text-sm text-earth-gray" data-testid="text-cashew-processing-description">
                  Supporting sustainable cashew processing facilities
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Quality & Standards */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          <div>
            <h3 className="text-3xl font-bold text-earth-gray mb-6" data-testid="text-quality-standards-title">
              Quality & Standards
            </h3>
            <div className="bg-white border-l-4 border-ubuntu-green p-6 rounded-r-xl shadow-md mb-6">
              <p className="text-lg text-earth-gray leading-relaxed" data-testid="text-quality-quote">
                "We ensure international quality by setting clear guidelines for planting, harvesting, processing, and packaging. 
                Our teams support certification processes and maintain rigorous product testing guaranteeing consistency from farm to export."
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex items-center">
                <CheckCircle className="text-ubuntu-green mr-3 w-5 h-5" />
                <span className="text-earth-gray" data-testid="text-quality-cert">
                  International quality certifications
                </span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="text-ubuntu-green mr-3 w-5 h-5" />
                <span className="text-earth-gray" data-testid="text-quality-testing">
                  Rigorous product testing protocols
                </span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="text-ubuntu-green mr-3 w-5 h-5" />
                <span className="text-earth-gray" data-testid="text-quality-guidelines">
                  Clear harvesting and processing guidelines
                </span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="text-ubuntu-green mr-3 w-5 h-5" />
                <span className="text-earth-gray" data-testid="text-quality-consistency">
                  Farm-to-export consistency guarantee
                </span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="text-ubuntu-green mr-3 w-5 h-5" />
                <span className="text-earth-gray" data-testid="text-quality-pest-free">
                  All crops are pest-free and meet international quality standards
                </span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="text-ubuntu-green mr-3 w-5 h-5" />
                <span className="text-earth-gray" data-testid="text-quality-fumigation">
                  Fumigation services and comprehensive documentation available
                </span>
              </div>
              <div className="mt-4 p-4 bg-ubuntu-cream rounded-lg">
                <h5 className="font-semibold text-earth-gray mb-2 text-sm">Available Certifications:</h5>
                <div className="grid grid-cols-2 gap-2 text-sm text-earth-gray">
                  <div>• SGS Inspection Certificate</div>
                  <div>• Phytosanitary Certificate</div>
                  <div>• Fumigation Certificate</div>
                  <div>• Port Sanitary Certificate</div>
                  <div>• Health Certificate of Fitness</div>
                  <div>• International Standards Compliance</div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex justify-center">
            <img 
              src="https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400" 
              alt="Premium cashew nuts quality inspection" 
              className="w-full max-w-md h-64 object-cover rounded-xl shadow-lg"
              data-testid="img-quality-cashews" 
            />
          </div>
        </div>

        {/* Training & Empowerment */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          <div>
            <img 
              src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400" 
              alt="Sustainable farming techniques" 
              className="w-full h-full object-cover rounded-xl shadow-lg"
              data-testid="img-farming-techniques" 
            />
          </div>
          <div>
            <h3 className="text-3xl font-bold text-earth-gray mb-6" data-testid="text-training-title">
              Vocational Training & Empowerment
            </h3>
            <div className="bg-white border-l-4 border-hibiscus-red p-6 rounded-r-xl shadow-md mb-6">
              <p className="text-lg text-earth-gray leading-relaxed" data-testid="text-training-quote">
                "Ubuntu Harvest aims to contribute to skills development by supporting training programs for farmers and young entrepreneurs. 
                We plan to create pathways for women in agriculture, ensuring that success is shared across communities."
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex items-center">
                <Users className="text-hibiscus-red mr-3 w-5 h-5" />
                <span className="text-earth-gray" data-testid="text-farmer-training">
                  Farmer training programs
                </span>
              </div>
              <div className="flex items-center">
                <UserCheck className="text-hibiscus-red mr-3 w-5 h-5" />
                <span className="text-earth-gray" data-testid="text-women-empowerment">
                  Women's empowerment initiatives
                </span>
              </div>
              <div className="flex items-center">
                <Sprout className="text-hibiscus-red mr-3 w-5 h-5" />
                <span className="text-earth-gray" data-testid="text-youth-employment">
                  Youth employment in agriculture
                </span>
              </div>
              <div className="flex items-center">
                <Lightbulb className="text-hibiscus-red mr-3 w-5 h-5" />
                <span className="text-earth-gray" data-testid="text-entrepreneurship">
                  Entrepreneurship support
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Trade Philosophy */}
        <div className="bg-gradient-to-r from-ubuntu-green to-emerald-600 text-white rounded-2xl p-8 text-center">
          <h3 className="text-3xl font-bold mb-6" data-testid="text-trade-philosophy-title">
            Trade, Not Aid
          </h3>
          <p className="text-xl leading-relaxed max-w-4xl mx-auto" data-testid="text-trade-philosophy-quote">
            "We believe in fair trade, not dependency. By connecting African farmers directly to global buyers, 
            we foster sustainable socio-economic growth and dignity in agriculture."
          </p>
        </div>
      </div>
    </div>
  );
}

import { Check } from "lucide-react";

export default function FutureVision() {
  return (
    <div className="py-16 bg-ubuntu-beige">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-earth-gray mb-6" data-testid="text-future-vision-title">
            Future Vision
          </h2>
          <p className="text-xl text-earth-gray max-w-3xl mx-auto" data-testid="text-future-vision-subtitle">
            Expanding sustainable agriculture across Africa through innovative projects and partnerships
          </p>
        </div>
        
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="md:flex">
            <div className="md:w-1/2">
              <img 
                src="https://images.unsplash.com/photo-1615811361523-6bd03d7748e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Sustainable palm oil plantation" 
                className="w-full h-64 md:h-full object-cover"
                data-testid="img-palm-plantation" 
              />
            </div>
            <div className="md:w-1/2 p-8">
              <h3 className="text-2xl font-bold text-ubuntu-green mb-4" data-testid="text-palm-project-title">
                50-Hectare Palm Oil Plantation Project
              </h3>
              <p className="text-earth-gray mb-6 leading-relaxed" data-testid="text-palm-project-description">
                Our upcoming sustainable palm oil plantation represents the future of ethical agriculture in Nigeria. 
                This project will demonstrate how modern, sustainable practices can deliver premium products while 
                supporting local communities and protecting the environment.
              </p>
              <ul className="space-y-2 text-earth-gray">
                <li className="flex items-center" data-testid="text-palm-commitment-1">
                  <Check className="text-ubuntu-green mr-3 w-5 h-5" />
                  Zero deforestation commitment
                </li>
                <li className="flex items-center" data-testid="text-palm-commitment-2">
                  <Check className="text-ubuntu-green mr-3 w-5 h-5" />
                  Community employment opportunities
                </li>
                <li className="flex items-center" data-testid="text-palm-commitment-3">
                  <Check className="text-ubuntu-green mr-3 w-5 h-5" />
                  Advanced sustainable farming techniques
                </li>
                <li className="flex items-center" data-testid="text-palm-commitment-4">
                  <Check className="text-ubuntu-green mr-3 w-5 h-5" />
                  International quality certification
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

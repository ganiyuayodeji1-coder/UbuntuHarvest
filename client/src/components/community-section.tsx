import { Coins, Globe, GraduationCap } from "lucide-react";

export default function CommunitySection() {
  return (
    <div className="py-16 bg-gradient-to-br from-ubuntu-green to-emerald-700 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-6" data-testid="text-community-title">
            Growing Together, Building Futures
          </h2>
          <p className="text-xl max-w-4xl mx-auto leading-relaxed" data-testid="text-community-description">
            Ubuntu Harvest exists to export premium African crops (hibiscus, sesame, and cashew) to the UK and international markets. 
            Our mission goes beyond trade: we are committed to giving back to local communities through economic empowerment, 
            education, and sustainable development.
          </p>
        </div>

        {/* Benefits to Communities */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center mb-12" data-testid="text-benefits-title">
            Benefits to Communities
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white bg-opacity-10 rounded-xl p-6 backdrop-blur-sm">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mb-4">
                <Coins className="text-white text-2xl w-8 h-8" />
              </div>
              <h4 className="text-xl font-semibold mb-3" data-testid="text-economic-success-title">
                Economic Success
              </h4>
              <p className="opacity-90" data-testid="text-economic-success-description">
                We support economic success for smallholder farmers by ensuring fair pricing and direct market access.
              </p>
            </div>
            <div className="bg-white bg-opacity-10 rounded-xl p-6 backdrop-blur-sm">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mb-4">
                <Globe className="text-white text-2xl w-8 h-8" />
              </div>
              <h4 className="text-xl font-semibold mb-3" data-testid="text-sdg-alignment-title">
                UN SDG Alignment
              </h4>
              <p className="opacity-90" data-testid="text-sdg-alignment-description">
                We invest in sustainable development projects, aligned with the United Nations Sustainable Development Goals (SDGs).
              </p>
            </div>
            <div className="bg-white bg-opacity-10 rounded-xl p-6 backdrop-blur-sm">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mb-4">
                <GraduationCap className="text-white text-2xl w-8 h-8" />
              </div>
              <h4 className="text-xl font-semibold mb-3" data-testid="text-community-investment-title">
                Community Investment
              </h4>
              <p className="opacity-90" data-testid="text-community-investment-description">
                We reinvest part of our profits into farmer training, women's empowerment, and youth employment in agriculture.
              </p>
            </div>
          </div>
        </div>

        {/* Competency Section */}
        <div className="bg-white bg-opacity-10 rounded-2xl p-8 backdrop-blur-sm mb-16">
          <h3 className="text-3xl font-bold text-center mb-8" data-testid="text-competency-title">
            Our Competency
          </h3>
          <p className="text-lg text-center mb-8 opacity-90 max-w-4xl mx-auto" data-testid="text-competency-description">
            We distinguish ourselves through deep experience and collaboration with leading research and government institutions in Nigeria:
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <h4 className="text-xl font-semibold mb-3" data-testid="text-iita-title">IITA Partnership</h4>
              <p className="opacity-90" data-testid="text-iita-description">
                International Institute of Tropical Agriculture – globally respected for agricultural research and innovation.
              </p>
            </div>
            <div className="text-center">
              <h4 className="text-xl font-semibold mb-3" data-testid="text-naerls-title">NAERLS Collaboration</h4>
              <p className="opacity-90" data-testid="text-naerls-description">
                National Agricultural Extension and Research Liaison Services – supporting farmer education and outreach.
              </p>
            </div>
            <div className="text-center">
              <h4 className="text-xl font-semibold mb-3" data-testid="text-fmard-title">FMARD Alignment</h4>
              <p className="opacity-90" data-testid="text-fmard-description">
                Federal Ministry of Agriculture and Rural Development – for agricultural policy alignment.
              </p>
            </div>
          </div>
        </div>

        {/* Partnership Philosophy */}
        <div className="text-center mb-16">
          <h3 className="text-3xl font-bold mb-8" data-testid="text-partnership-title">
            Partnership & Cooperation
          </h3>
          <div className="bg-white bg-opacity-10 rounded-2xl p-8 backdrop-blur-sm max-w-4xl mx-auto">
            <p className="text-lg leading-relaxed opacity-90" data-testid="text-partnership-quote">
              "Partnerships matter to us. We believe in working at eye-level—with our farmers in Africa, with governments, 
              and with our customers. Together, we design solutions that fit real needs. From planning to implementation 
              to follow-up, we remain by your side. The depth of involvement is yours to choose, but our commitment never wavers."
            </p>
          </div>
        </div>

        {/* Global Relations */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white bg-opacity-10 rounded-xl p-6 backdrop-blur-sm">
            <h4 className="text-2xl font-semibold mb-4" data-testid="text-european-african-title">
              European-African Trade
            </h4>
            <p className="opacity-90" data-testid="text-european-african-description">
              Strengthening European–African trade relations with transparency and mutual respect.
            </p>
          </div>
          <div className="bg-white bg-opacity-10 rounded-xl p-6 backdrop-blur-sm">
            <h4 className="text-2xl font-semibold mb-4" data-testid="text-afro-american-title">
              Afro-American Relations
            </h4>
            <p className="opacity-90" data-testid="text-afro-american-description">
              Building bridges through Afro-American trade relations, promoting shared prosperity across continents.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

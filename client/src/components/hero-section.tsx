export default function HeroSection() {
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
    <div className="relative bg-gradient-to-r from-ubuntu-green to-emerald-600 text-white">
      <div 
        className="absolute inset-0 bg-black opacity-30"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1625246333195-78d9c38ad449?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      ></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6" data-testid="text-hero-title">
            Ubuntu Harvest
          </h1>
          <p className="text-xl md:text-2xl mb-4 font-medium" data-testid="text-hero-subtitle">
            Shared Prosperity Through Ethical Agriculture
          </p>
          <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto opacity-90" data-testid="text-hero-description">
            Connecting Nigerian Farm Produce to Markets and Opportunities through ethical sourcing, sustainability, and direct trade partnerships
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => scrollToSection('trade')}
              className="bg-hibiscus-red hover:bg-red-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-200"
              data-testid="button-explore-crops"
            >
              Explore Our Crops
            </button>
            <button 
              onClick={() => scrollToSection('community')}
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-ubuntu-green px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200"
              data-testid="button-our-mission"
            >
              Our Mission
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

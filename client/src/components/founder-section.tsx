import founderImage from "@assets/image_1756044182795.png";

export default function FounderSection() {
  return (
    <div className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2">
            <img 
              src={founderImage} 
              alt="Ayodeji Ganiyu, MCIWEM" 
              className="w-64 h-64 rounded-full object-cover shadow-lg mx-auto"
              data-testid="img-founder-photo" 
            />
          </div>
          <div className="lg:w-1/2">
            <h2 className="text-4xl font-bold text-earth-gray mb-6" data-testid="text-founder-section-title">
              Meet Our Founder
            </h2>
            <h3 className="text-2xl font-semibold text-ubuntu-green mb-4" data-testid="text-founder-name">
              Ayodeji Ganiyu, MCIWEM
            </h3>
            <p className="text-lg text-earth-gray mb-6 leading-relaxed" data-testid="text-founder-bio-1">
              A passionate agricultural entrepreneur specializing in sustainable farming and international trade. 
              As a Member of the Chartered Institution of Water and Environmental Management (MCIWEM), 
              Ayodeji brings technical excellence and environmental consciousness to every aspect of Ubuntu Harvests.
            </p>
            <p className="text-lg text-earth-gray leading-relaxed" data-testid="text-founder-bio-2">
              His vision extends beyond traditional agriculture export - connecting African farmers with UK, European (Netherlands, Spain, Germany, France), US, and global markets 
              while ensuring environmental sustainability and community empowerment at every step.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

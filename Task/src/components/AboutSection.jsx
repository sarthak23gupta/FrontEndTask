import AboutContent from "./AboutContent";
import AboutImage from "./AboutImage";
const AboutSection = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      
      <div className="grid md:grid-cols-2 gap-10 items-center">
        
        {/* LEFT */}
        <AboutContent />

        {/* RIGHT */}
        <AboutImage />

      </div>

    </section>
  );
};

export default AboutSection;
import LearningCard from "./LearningCard";

const AboutContent = () => {
  return (
    <div>
      
      {/* Label */}
      <p className="text-sm text-[#7A4E2D] font-semibold tracking-wide uppercase">
        About Us
      </p>

      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-semibold mt-3 leading-tight">
        The clarity you’ve been looking for
      </h2>

      {/* Description */}
      <p className="text-gray-600 mt-4 max-w-lg">
        We created Rudradhara to make Rudraksha easy to understand, not overwhelming.
        Every piece is selected with care and presented with clear information—
        so you can learn, compare, and choose with confidence, without pressure or confusion.
      </p>

      {/* Button */}
      <button className="mt-6 bg-[#7A4E2D] text-white px-5 py-3 rounded-md hover:opacity-90 transition">
        About Rudradhara →
      </button>

      {/* Highlight Card */}
      <LearningCard />

    </div>
  );
};

export default AboutContent;
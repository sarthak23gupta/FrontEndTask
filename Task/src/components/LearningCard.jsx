import Rectangle from "../assets/Rectangle.png"
const LearningCard = () => {
  return (
    <div src={Rectangle}  className="mt-8 bg-[#E6CFAE] rounded-xl p-6">
      {/* <img src="" alt="" /> */}
      <h3 className="text-xl font-semibold">
        {/* <img src={Rectangle} alt="" /> */}
        Start with understanding
      </h3>

      <p className="text-gray-700 mt-3 text-sm max-w-md">
        Rudraksha is deeply personal. That’s why we focus on education first—
        covering mukhi, origin, sizing, care, and authenticity—before anything else.
      </p>

      <button className="mt-4 bg-white px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-100 transition">
        Visit the Learning Hub →
      </button>

    </div>
  );
};

export default LearningCard;
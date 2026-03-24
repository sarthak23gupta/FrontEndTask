import ClearNotConfusing from "../assets/ClearNotConfusing.png"
const RudrakshaCard = () => {
  return (
    <div className="relative rounded-xl overflow-hidden">
      
      <img
        src={ClearNotConfusing}
        alt="rudraksha"
        className="w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-black/30 p-6 flex flex-col justify-center">
        
        <h2 className="text-white text-2xl md:text-3xl font-semibold max-w-md">
          Rudraksha should feel clear, not confusing.
        </h2>

        <p className="text-white/90 mt-2 text-sm">
          We keep it simple, transparent, and learning-first.
        </p>

        <button className="mt-4 bg-white text-black px-4 py-2 rounded-md w-fit">
          Explore Rudraksha →
        </button>
      </div>
    </div>
  );
};

export default RudrakshaCard;
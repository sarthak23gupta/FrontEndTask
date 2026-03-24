import Complementary from "../assets/Complementary.png"
const SpiritualCard = () => {
  return (
    <div className="relative rounded-xl overflow-hidden">
      
      <img
        src={Complementary}
        alt="spiritual tools"
        className="w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center p-6">
        
        <h2 className="text-white text-2xl md:text-3xl font-semibold">
          Complementary spiritual tools
        </h2>

        <div className="my-4 w-24 h-[2px] bg-white opacity-70"></div>

        <p className="text-white/90 text-sm max-w-md">
          Shankh, pooja items, yantras, kavach, shivling & sacred essentials
          for complete setups.
        </p>

        <button className="mt-6 bg-white text-black px-5 py-2 rounded-md font-medium hover:bg-gray-200 transition">
          Explore More →
        </button>
      </div>
    </div>
  );
};

export default SpiritualCard;
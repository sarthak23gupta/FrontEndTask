// Hero.jsx
import ShivTwo from "../assets/ShivTwo.png"
export default function Hero() {
  return (
    <div className="relative h-[500px] w-full">
      
      {/* Background Image */}
      <img
        src={ShivTwo}
        alt="hero"
        className="w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30"></div>

      {/* Content */}
      <div className="absolute top-1/2 left-10 transform -translate-y-1/2 text-white max-w-xl">
        
        <h1 className="text-4xl md:text-5xl font-bold mb-4 ">
          Authentic Rudraksha in Mauritius, selected with care
        </h1>

        <p className="mb-6 text-sm md:text-base">
          A calm, learning-first space to understand mukhi, origin,
          sizing, and care.
        </p>

        <div className="flex gap-4">
          <button className="bg-[#7a4b2c] px-5 py-3 rounded">
            Explore Rudraksha
          </button>

          <button className="border border-white px-5 py-3 rounded">
            Start with Basics
          </button>
        </div>
      </div>
    </div>
  );
}
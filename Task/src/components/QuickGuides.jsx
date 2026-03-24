// QuickGuides.jsx
import RudrakshaBasics from "../assets/RudrakshaBasics.png"
import DailyWearJapa from "../assets/DailyWearJapa.png"
import NepalJava from "../assets/NepalJava.png"
import RealOrFake from "../assets/RealOrFake.png"
import InHandMala from "../assets/InHandMala.png"
import InHandMalaTwo from "../assets/InHandMalaTwo.png"
export default function QuickGuides() {
  return (
    <div className="py-16 px-6 md:px-12 grid md:grid-cols-2 gap-10 items-center">
      
      {/* LEFT */}
      <div>
        <p className="text-orange-600 font-semibold mb-2">
          START HERE
        </p>

        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          New to Rudraksha? <br />
          <span className="text-orange-600">
            Start with these quick guides.
          </span>
        </h2>

        {/* Guide Items */}
        <div className="grid grid-cols-2 gap-6 mb-6">
          
          <div>
            <img src={RudrakshaBasics} className="w-12 mb-2" />
            <h3 className="font-semibold">Rudraksha basics</h3>
            <p className="text-sm text-gray-600">
              Mukhi, origin, sizing
            </p>
          </div>

          <div>
            <img src={DailyWearJapa} className="w-12 mb-2" />
            <h3 className="font-semibold">Daily wear vs Japa mala</h3>
            <p className="text-sm text-gray-600">
              What suits your routine
            </p>
          </div>

          <div>
            <img src={NepalJava} className="w-12 mb-2" />
            <h3 className="font-semibold">Nepal/Java</h3>
            <p className="text-sm text-gray-600">
              How to choose
            </p>
          </div>

          <div>
            <img src={RealOrFake} className="w-12 mb-2" />
            <h3 className="font-semibold">Real vs fake</h3>
            <p className="text-sm text-gray-600">
              Checklist before buying
            </p>
          </div>

        </div>

        <button className="bg-[#7a4b2c] text-white px-5 py-3 rounded">
          Start Learning →
        </button>
      </div>

      {/* RIGHT IMAGES */}
      <div className="relative h-[400px]">
        
        <img
          src={InHandMala}
          className="absolute w-72 h-80 object-cover rounded-xl left-10 top-0 shadow-lg"
        />

        <img
          src={InHandMalaTwo}
          className="absolute w-60 h-72 object-cover rounded-xl right-0 bottom-0 shadow-lg"
        />

      </div>
    </div>
  );
}
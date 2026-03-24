// Collections.jsx
import LooseRudrakshaBeads from "../assets/LooseRudrakshaBeads.png"
import RudrakshaMalaJapa from "../assets/RudrakshaMalaJapa.png"
import RudrakshaBraclet from "../assets/RudrakshaBraclet.png"
import SpecialRudraksha from "../assets/SpecialRudraksha.png"
const data = [
  {
    title: "Loose Rudraksha Beads",
    desc: "Explore mukhi-wise options",
    img: {LooseRudrakshaBeads},
    btn: "Explore Loose Beads",
  },
  {
    title: "Rudraksha Malas",
    desc: "Learn about bead size",
    img: {RudrakshaMalaJapa},
    btn: "Explore Malas",
  },
  {
    title: "Rudraksha Bracelets",
    desc: "Comfortable daily wear",
    img: {RudrakshaBraclet},
    btn: "Explore Bracelets",
  },
  {
    title: "Special Rudraksha",
    desc: "Distinct forms",
    img: {SpecialRudraksha},
    btn: "Explore Special",
  },
];

export default function Collections() {
  return (
    <div className="py-16 px-6 md:px-12 text-center">
      
      <h2 className="text-3xl font-bold mb-10">
        Rudraksha collections
      </h2>

      <div className="grid md:grid-cols-4 gap-6">
        
        {data.map((item, i) => (
          <div key={i} className="bg-white rounded-xl shadow-sm p-4">
            
            <img
              src={item.img}
              className="rounded-lg mb-4 h-40 w-full object-cover"
            />

            <h3 className="font-semibold mb-2">
              {item.title}
            </h3>

            <p className="text-sm text-gray-600 mb-4">
              {item.desc}
            </p>

            <button className="border border-[#7a4b2c] px-4 py-2 rounded text-sm">
              {item.btn} →
            </button>

          </div>
        ))}

      </div>
    </div>
  );
}
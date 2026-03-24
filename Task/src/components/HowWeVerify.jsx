// HowWeVerify.jsx

const steps = [
  {
    title: "Selection",
    desc: "Every Rudraksha is handpicked based on origin, bead quality, mukhi clarity, weight, and natural surface integrity.",
    icon: "🖱️",
  },
  {
    title: "Identification",
    desc: "Each bead is carefully identified through traditional methods and expert evaluation.",
    icon: "🔍",
  },
  {
    title: "Documentation",
    desc: "Every Rudraksha comes with certification, lab reports, and proper records.",
    icon: "📄",
  },
  {
    title: "Energisation",
    desc: "Rudrakshas are energised through Vedic rituals enhancing their alignment.",
    icon: "⚡",
  },
];

export default function HowWeVerify() {
  return (
    <div className="bg-[#e6cfa7] py-16 px-6 text-center">
      
      {/* Heading */}
      <h2 className="text-3xl font-bold mb-4">
        How we verify
      </h2>

      <p className="max-w-2xl mx-auto text-sm mb-12">
        Every Rudraksha is carefully examined through traditional methods,
        expert evaluation, and sacred authenticity checks.
      </p>

      {/* Steps */}
      <div className="grid md:grid-cols-4 gap-8">
        
        {steps.map((step, i) => (
          <div key={i} className="flex flex-col items-center">
            
            {/* Circle */}
            <div className="w-56 h-56 border border-dashed border-brown-600 rounded-full flex flex-col justify-center items-center p-6">
              
              <div className="text-3xl mb-3">
                {step.icon}
              </div>

              <h3 className="font-semibold mb-2">
                {step.title}
              </h3>

              <p className="text-xs text-gray-700">
                {step.desc}
              </p>

            </div>

          </div>
        ))}

      </div>
    </div>
  );
}
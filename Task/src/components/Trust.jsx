// Trust.jsx
import ClearProductClarity from "../assets/ClearProductClarity.png"
import ProfessionalCuration from "../assets/ProfessionalCuration.png"
import VerifySelection from "../assets/VerifySelection.png"
import MaskGroupHand from "../assets/MaskGroupHand.png"
export default function Trust() {
  return (
    <div className="py-12 px-6 text-center">
      
      <h2 className="text-2xl font-semibold mb-8">
        Trust Pillars
      </h2>

      {/* Image */}
      <img
        // src="/MaskGroup.jpg"
        // src="../assets/Mask_group.png"
        src={MaskGroupHand}
        alt="rudraksha"
        className="w-full max-w-5xl mx-auto rounded-lg mb-10"
      />

      {/* Cards */}
      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        
        <div>
            <img src={VerifySelection} alt="" />
          <h3 className="font-semibold">Verified selection</h3>
          <p className="text-sm text-gray-600">
            Natural quality & sorting standards.
          </p>
        </div>

        <div>
          <img src={ClearProductClarity} alt="" />
          <h3 className="font-semibold">Clear product clarity</h3>
          <p className="text-sm text-gray-600">
            Mukhi, origin, and care guidance.
          </p>
        </div>

        <div>
            <img src={ProfessionalCuration} alt="" />
          <h3 className="font-semibold">Professional Curation</h3>
          <p className="text-sm text-gray-600">
            Detailed list of products.
          </p>
        </div>

      </div>
    </div>
  );
}
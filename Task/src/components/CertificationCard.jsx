import IAF from "../assets/IAF.png"
import IAS from "../assets/IAS.png"
const CertificationCard = () => {
  return (
    <div className="border rounded-xl p-6 flex flex-col items-center justify-center text-center">
      
      <h3 className="text-lg font-semibold">
        ISO 9001:2015 Certified Lab
      </h3>

      <div className="flex items-center gap-6 mt-4">
        <img src={IAF} alt="IAF" className="h-16" />
        <img src={IAS} alt="IAS" className="h-16" />
      </div>

    </div>
  );
};

export default CertificationCard;
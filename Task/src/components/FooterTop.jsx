import FooterRudra from "../assets/FooterRudra.png"
const FooterTop = () => {
  return (
    <div className="flex flex-col md:flex-row justify-between items-center gap-6 border-b border-gray-700 pb-6">
      
      {/* Logo */}
      <img src={FooterRudra} alt="logo" className="h-12" />

      {/* WhatsApp */}
      <div className="flex items-center gap-3 text-sm">
        <span>Reach Us on WhatsApp</span>
        <span className="font-semibold text-lg">52590394</span>
      </div>

    </div>
  );
};

export default FooterTop;
import FooterTop from "./FooterTop";
import FooterGrid from "./FooterGrid";
import FooterBottom from "./FooterBottom";
import BlackFooter from "../assets/BlackFooter.png"

const Footer = () => {
  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <img src={BlackFooter} alt="" />
        
        <FooterTop />
        <FooterGrid />
        <FooterBottom />

      </div>
    </footer>
  );
};

export default Footer;
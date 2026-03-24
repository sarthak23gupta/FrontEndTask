import React from 'react'
import Asset from '../assets/Asset.png'
//  import Asset from "../assets/Asset.png"
 const Navbar = () => {
   return (
     <div className="flex justify-between items-center px-8 py-4 bg-white shadow-sm">
      
        {/* Logo */}
        <h1 className="text-2xl font-bold text-brown-700">
            
            <img src={Asset} alt="" />
        </h1>

        {/* Links */}
        <div className="hidden md:flex gap-6 text-sm">
            <a href="#">About Us</a>
            <a href="#">Blogs</a>
            <a href="#">Learn</a>
            <a href="#">Calculator</a>
            <a href="#">Contact</a>
        </div>

        {/* Button */}
        <button className="bg-[#7a4b2c] text-white px-4 py-2 rounded">
            Explore Rudraksha
        </button>
     </div>
   )
 }

 export default Navbar





// import React from "react";

// const Hero = () => {
//   return (
//     <section className="relative w-full h-[90vh] overflow-hidden">
      
//       {/* Background Image */}
//       <img
//         src={Asset} // replace with your background image
//         alt="background"
//         className="absolute inset-0 w-full h-full object-cover"
//       />

//       {/* Gradient Overlay */}
//       <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/70 to-transparent"></div>

//       {/* Content */}
//       <div className="relative z-10 max-w-7xl mx-auto px-6 h-full flex items-center">
        
//         {/* Left Content */}
//         <div className="max-w-xl">
//           <h1 className="text-4xl md:text-5xl font-bold text-brown-800 leading-tight">
//             Authentic Rudraksha <br />
//             in Mauritius, selected <br />
//             with care
//           </h1>

//           <p className="mt-4 text-gray-700 text-lg">
//             A calm, learning-first space to understand mukhi, origin,
//             sizing, and care, so your choice feels clear and confident.
//           </p>

//           {/* Buttons */}
//           <div className="mt-6 flex gap-4">
//             <button className="bg-brown-700 text-white px-6 py-3 rounded-md hover:bg-brown-800 transition">
//               Explore Rudraksha →
//             </button>

//             <button className="border border-gray-400 px-6 py-3 rounded-md hover:bg-gray-100 transition">
//               Start with the Basics →
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Right Statue Image */}
//       <img
//         src="/shiva.png" // replace with your statue image
//         alt="shiva statue"
//         className="absolute bottom-0 right-10 h-[80%] object-contain"
//       />
//     </section>
//   );
// };

// export default Hero;

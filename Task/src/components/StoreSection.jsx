import Location from "../assets/Location.png"
const StoreSection = () => {
  return (
    <div className="bg-gray-50 p-6 rounded-xl">
      
      <h2 className="text-2xl md:text-3xl font-semibold">
        Visit our store
      </h2>

      <h3 className="text-lg font-medium mt-2">
        Visit Rudradhara in Mauritius
      </h3>

      <p className="text-gray-600 mt-2 text-sm">
        If you prefer understanding products in person, visit our store for a guided,
        unhurried experience.
      </p>

      {/* Info Grid */}
      <div className="grid grid-cols-2 gap-6 mt-4 text-sm">
        
        <div>
          <p className="font-semibold">Hours</p>
          <p className="text-gray-600 mt-1">
            Monday to Saturday: 10:00 AM – 6:00 PM
          </p>
          <p className="text-gray-600">
            Sunday: 10:00 AM – 2:00 PM
          </p>
        </div>

        <div>
          <p className="font-semibold">Store address</p>
          <p className="text-gray-600 mt-1">
            Royal Road Mare D’albert
          </p>
        </div>
      </div>

      {/* Button */}
      <button className="mt-6 bg-[#7A4E2D] text-white px-5 py-3 rounded-md hover:opacity-90 transition">
        Book an appointment on WhatsApp →
      </button>

      {/* Map */}
      <div className="mt-4 rounded-lg overflow-hidden">
        <img
          src={Location}
          alt="map"
          className="w-full h-40 object-cover"
        />
      </div>

    </div>
  );
};

export default StoreSection;
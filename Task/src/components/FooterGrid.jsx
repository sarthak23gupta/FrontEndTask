const FooterGrid = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-8 text-sm">
      
      {/* Column 1 */}
      <div>
        <h4 className="font-semibold mb-3">Store Address</h4>
        <p className="text-gray-400">Royal Road Mare D’albert</p>

        <h4 className="font-semibold mt-4 mb-2">Hours</h4>
        <p className="text-gray-400">Mon–Sat: 10 AM – 6 PM</p>
        <p className="text-gray-400">Sun: 10 AM – 2 PM</p>

        <h4 className="font-semibold mt-4 mb-2">Follow Us</h4>
        <div className="flex gap-3 text-lg">
          <span>📱</span>
          <span>📷</span>
          <span>❌</span>
          <span>💼</span>
        </div>
      </div>

      {/* Column 2 */}
      <div>
        <h4 className="font-semibold mb-3">Categories</h4>
        <ul className="space-y-2 text-gray-400">
          <li>Kavach</li>
          <li>Bracelet</li>
          <li>Gems</li>
          <li>Shivling Set</li>
          <li>Rudraksha</li>
          <li>Mala</li>
        </ul>
      </div>

      {/* Column 3 */}
      <div>
        <h4 className="font-semibold mb-3">Quick Links</h4>
        <ul className="space-y-2 text-gray-400">
          <li>About Us</li>
          <li>Blogs</li>
          <li>Learn How to Choose</li>
          <li>Contact Us</li>
          <li>Mauritius Store</li>
        </ul>
      </div>

      {/* Column 4 */}
      <div>
        <h4 className="font-semibold mb-3">Other Links</h4>
        <ul className="space-y-2 text-gray-400">
          <li>Calculator</li>
          <li>Explore Rudraksha</li>
          <li>Start with Basics</li>
          <li>Authenticity Promise</li>
          <li>Store Details</li>
        </ul>
      </div>

    </div>
  );
};

export default FooterGrid;
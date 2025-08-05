import React from "react";
import Marquee from "react-fast-marquee";

const MarqueeInHome = () => {
  return (
    <div className="border border-gray-300 max-w-6xl mx-auto
     border-b-orange-600 rounded-full px-8 py-4 mt-20 bg-white">
      <Marquee
        className="text-cyan-600"
        pauseOnHover
        gradient={false}
        speed={70}
      >
        🛍️ Big Sale - Up to 50% OFF on all electronics! &nbsp;&nbsp;&nbsp; 🚚
        Free Shipping on orders over $99! &nbsp;&nbsp;&nbsp; 🎉 New Arrivals:
        Check out the latest trends! &nbsp;&nbsp;&nbsp;
      </Marquee>
    </div>
  );
};

export default MarqueeInHome;

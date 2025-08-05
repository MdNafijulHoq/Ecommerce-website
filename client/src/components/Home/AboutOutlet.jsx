import { MapPin, Search, X } from "lucide-react";
import { useState } from "react";

const AboutOutlet = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      {/* Main Section */}
      <div
        className="container mx-auto rounded border border-transparent px-4 sm:px-10 md:px-14 py-10 md:py-20 mt-10 md:mt-20 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 flex 
        flex-col md:flex-row items-center justify-between gap-6"
      >
        {/* Left Section */}
        <div className="flex flex-col sm:flex-row items-center md:items-start text-white text-center md:text-left gap-4">
          <MapPin size={50} />
          <div className="flex flex-col items-center sm:items-start justify-center">
            <h3 className="text-lg sm:text-xl font-semibold leading-tight">
              Visit Our Store & Get Your Desired IT Product!
            </h3>
            <p className="text-base sm:text-lg opacity-90">
              We're here to help you 24/7 — online or in-store.
            </p>
          </div>
        </div>

        {/* Right Section */}
        <div className="w-full md:w-auto flex justify-center md:justify-end">
          <button
            onClick={() => setShowModal(true)}
            className="w-full sm:w-auto min-w-60 px-6 py-3 sm:px-8 sm:py-4 flex justify-center items-center gap-x-3
              bg-amber-400 hover:bg-amber-500 rounded-full text-black font-semibold shadow-md transition-all"
          >
            <span className="text-sm sm:text-base md:text-lg">
              Find Our Store
            </span>
            <Search size={24} color="black" />
          </button>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-opacity-50 flex items-center justify-center backdrop-blur-sm">
          <div className="relative bg-white rounded-xl shadow-lg w-11/12 md:w-1/2 max-w-xl p-6">
            {/* Close Button */}
            <button
              className="absolute top-2 right-2 text-gray-600 hover:text-red-500 transition"
              onClick={() => setShowModal(false)}
            >
              <X size={24} />
            </button>

            {/* Modal Content */}
            <h2 className="text-xl font-semibold mb-4">
              📍 Our Store Locations
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {/* Dhaka Card */}
              <div className="bg-gray-100 rounded-lg p-4 shadow-md">
                <h4 className="text-lg font-semibold mb-1 text-indigo-600">
                  📍 Dhaka
                </h4>
                <p className="text-gray-700">Gulshan 2, Road 30, DCC Market</p>
              </div>

              {/* Chattogram Card */}
              <div className="bg-gray-100 rounded-lg p-4 shadow-md">
                <h4 className="text-lg font-semibold mb-1 text-indigo-600">
                  📍 Chattogram
                </h4>
                <p className="text-gray-700">GEC Circle, Multiplan Center</p>
              </div>

              {/* Rajshahi Card */}
              <div className="bg-gray-100 rounded-lg p-4 shadow-md">
                <h4 className="text-lg font-semibold mb-1 text-indigo-600">
                  📍 Rajshahi
                </h4>
                <p className="text-gray-700">
                  Saheb Bazar, City Tower (5th Floor)
                </p>
              </div>

              {/* Hotline & Time Card */}
              <div className="bg-gray-100 rounded-lg p-4 shadow-md">
                <h4 className="text-lg font-semibold mb-1 text-indigo-600">
                  📞 Hotline
                </h4>
                <p className="text-gray-700 mb-2">+880 1234 567890</p>
                <h4 className="text-lg font-semibold mb-1 text-indigo-600">
                  ⏰ Open
                </h4>
                <p className="text-gray-700">10:00 AM – 9:00 PM (Everyday)</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AboutOutlet;

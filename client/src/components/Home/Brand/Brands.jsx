import React from "react";
import { Link } from "react-router";

const Brands = ({ brand }) => {
  const { brandName, brandImg, _id } = brand;


  return (
    <Link to={`/brand/brandDetails/${_id}`}>
      <div title={brandName} className="w-36 rounded-xl shadow-md p-4 flex flex-col items-center bg-white">
          <img
            className="w-20 h-20 object-contain rounded-md"
            src={brandImg}
            alt={`Brand ${brandName}`}
          />
          <p className="mt-3 font-semibold text-center text-sm sm:text-base text-gray-800">
            {brandName}
          </p>
        </div>
    </Link>
  );
};

export default Brands;

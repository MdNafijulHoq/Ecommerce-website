import React from "react";
import { Rating } from "@smastrom/react-rating";
import "@smastrom/react-rating/style.css";
import { Link } from "react-router";
const ProductCart = ({ product }) => {

  return (
    <div>

      {/* Right part start */}
      <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col hover:border-2 hover:border-red-800">
      {/* Product Image */}
     <Link to={`/details/${product._id}`}>
      <img
          src={product.image}
          alt={product.title}
          className="w-full h-48 object-cover"
        />
   

      {/* Product Info */}
      <div className="p-4 flex flex-col justify-between flex-grow">
        {/* Title */}
       
        <h4 className="text-lg font-semibold text-gray-800 line-clamp-2">
          {product.title}
        </h4>

        {/* Short Description */}
        <p className="text-sm text-gray-500 mt-1 line-clamp-3">
          {product.shortDes}
        </p>

       
        {/* Price Info */}
        <div className="mt-3">
          {product.discount ? (
            <div className="flex items-center gap-2">
              <span className="text-red-600 font-bold text-lg">
                ${product.discountPrice}
              </span>
              <span className="text-gray-400 line-through text-sm">
                ${product.price}
              </span>
            </div>
          ) : (
            <span className="text-amber-600 font-bold text-lg">
              ${product.price}
            </span>
          )}
        </div>

        {/* Rating & Stock */}
        <div className="flex justify-between items-center mt-2 text-sm">
          <span>
            <Rating style={{ maxWidth: 70 }} value={product.star} readOnly />
          </span>
          <span className={product.stock ? "text-green-500" : "text-red-500"}>
            {product.stock ? "In Stock" : "Out of Stock"}
          </span>
        </div>

        {/* Brand & Category */}
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-2">
            <img
              src={product.brand.brandImg}
              alt={product.brand.brandName}
              className="w-6 h-6 object-contain"
            />
            <span className="text-xs text-gray-600">
              {product.brand.brandName}
            </span>
          </div>
          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-md">
            {product.category.categoryName}
          </span>
        </div>

        {/* Button */}

        {/* <div className="flex items-center mt-5 gap-4 text-base">
          <button className="w-full py-3.5 cursor-pointer font-medium bg-gray-100 text-gray-800/80 hover:bg-gray-200 transition rounded-md">
            Add to Cart
          </button>
          <button className="w-full py-3.5 cursor-pointer font-medium bg-indigo-500 text-white hover:bg-indigo-600 transition rounded-md">
            Buy now
          </button>
        </div> */}
      </div>
      </Link>
    </div>
      {/* Right part end */}

    </div>
  );
};

export default ProductCart;

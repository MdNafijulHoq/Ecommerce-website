import React from "react";
import { Link } from "react-router";

const Categories = ({ category }) => {
  const { categoryName, categoryImg, _id } = category;
  return (
    <Link to={`/category/categoryDetails/${_id}`}>
      <div
        title={categoryName}
        className="container w-72 sm:w-52 bg-white flex flex-col items-center rounded-lg shadow-md overflow-hidden"
      >
        <img
          className="w-full h-60 sm:h-40 object-cover rounded-t-lg"
          src={categoryImg}
          alt={categoryName}
        />
        <p className="font-semibold text-lg py-2">{categoryName}</p>
      </div>
    </Link>
  );
};

export default Categories;

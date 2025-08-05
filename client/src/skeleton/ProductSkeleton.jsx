import React from "react";

const ProductSkeleton = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 mt-20 mb-8 mx-auto px-4 sm:px-6 lg:px-8 gap-y-12 place-items-center">
      {Array.from({ length: 8 }).map((_, index) => (
        <div key={index} className="flex w-52 flex-col gap-4">
          <div className="skeleton h-32 w-full"></div>
          <div className="skeleton h-4 w-28"></div>
          <div className="skeleton h-4 w-full"></div>
          <div className="skeleton h-4 w-full"></div>
        </div>
      ))}
    </div>
  );
};

export default ProductSkeleton;

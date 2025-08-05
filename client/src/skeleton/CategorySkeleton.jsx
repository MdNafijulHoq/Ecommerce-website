import React from "react";

const CategorySkeleton = () => {
  return (
    <div className="flex flex-wrap gap-4 items-center justify-center mt-20 mb-8">
  {Array.from({ length: 14 }).map((_, index) => (
    <div
      key={index}
      className="w-full sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/8 flex flex-col gap-4"
    >
      <div className="skeleton h-32 w-full"></div>
      <div className="skeleton h-4 w-3/4"></div>
    </div>
  ))}
</div>

  );
};

export default CategorySkeleton;


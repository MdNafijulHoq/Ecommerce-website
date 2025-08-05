import React from "react";

const FeaturesSkeleton = () => {
  return (
    <div className="flex flex-wrap justify-center items-center gap-4 mt-20 mb-8">
  {Array.from({ length: 4 }).map((_, index) => (
    <div
      key={index}
      className="w-full sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/5 flex flex-col gap-4"
    >
      <div className="flex items-center gap-4">
        <div className="skeleton h-16 w-16 shrink-0 rounded-full"></div>
        <div className="flex flex-col gap-4">
          <div className="skeleton h-4 w-20"></div>
          <div className="skeleton h-4 w-28"></div>
        </div>
      </div>
    </div>
  ))}
</div>

  );
};

export default FeaturesSkeleton;

import React from "react";

const SliderSkeleton = () => {
  return (
    <div className="mb-8">
      <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-4 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-14">
        {/* Left Slider */}
        <div className="flex flex-col gap-4 gap-y-12">
          <div className="space-y-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="skeleton h-6 max-w-md rounded-full"
              ></div>
            ))}
          </div>

          <div className="space-y-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="skeleton h-6 max-w-md rounded-full"
              ></div>
            ))}
          </div>
        </div>

        {/* Right Slider */}
        <div className="flex justify-center">
          <div className="skeleton h-72 w-full max-w-lg rounded-2xl shadow"></div>
        </div>
      </div>

      {/* Optional Dots/Indicators Skeleton */}
      <div className="flex justify-center gap-2 mt-4">
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className="skeleton h-2 w-4 rounded-full"></div>
        ))}
      </div>
    </div>
  );
};

export default SliderSkeleton;

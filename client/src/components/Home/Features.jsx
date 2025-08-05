import React from "react";

const Features = ({ feature }) => {
  const { img, name, description } = feature;
  return (
    <div
      title={name}
      className="w-80 h-40 overflow-hidden flex items-center gap-x-5 p-4 rounded-xl shadow-sm bg-white dark:bg-gray-800"
    >
      <img
        className="w-20 h-20 object-cover rounded-xl"
        src={img}
        alt={`Logo ${name}`}
      />
      <div className="space-y-1">
        <div className="text-xl font-medium text-black dark:text-white">
          {name}
        </div>
        <p className="text-gray-500 text-lg font-semibold dark:text-gray-400">
          {description}
        </p>
      </div>
    </div>
  );
};

export default Features;

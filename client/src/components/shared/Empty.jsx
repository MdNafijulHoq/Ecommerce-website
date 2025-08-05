import React from 'react';

const Empty = () => {
    return (
        <div className="flex flex-col items-center justify-center py-[135px] px-4">
          <img
            src="https://cdn-icons-png.flaticon.com/512/4076/4076549.png"
            alt="No Product"
            className="w-28 h-28 opacity-70"
          />
          <h3 className="text-xl font-semibold text-gray-700 mt-4">No Products Found</h3>
          <p className="text-gray-500 mt-2 text-center max-w-md">
            Sorry! There are currently no products available for this brand. Please check back later or explore other categories.
          </p>
        </div>
    );
};

export default Empty;
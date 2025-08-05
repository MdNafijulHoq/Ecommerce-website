import React, { useEffect } from "react";
import { Rating } from '@smastrom/react-rating'
import { Airplay, BadgeDollarSign, Layers2 } from "lucide-react";

import '@smastrom/react-rating/style.css'
import ProductCart from "../shared/ProductCart";
const ProductTab = ({productRemarkTab, productRemark, getProductRemark, activeTab, setActiveTab}) => {


  useEffect(() => {
  }, [activeTab]);

const handleTabClick = (tab) => {
  const tabValue = String(tab);
  setActiveTab(tabValue);
  getProductRemark(tabValue);
};

  return (
    <>
    {/* Tab Section */}
    <div className="flex flex-wrap items-center justify-center p-4">
      {productRemarkTab &&
        productRemarkTab?.map((tab,index) => {
          const tabValue = String(tab);
          return (
            <button
            key={index}
            onClick={() => handleTabClick(tabValue)}
            className={`border-2 rounded-lg px-4 py-2 my-2 mx-2 transition duration-300 ease-in-out
              ${activeTab === tabValue ? "bg-orange-400 text-white border-orange-400" : "border-orange-400 hover:bg-orange-400 hover:text-white"}`}
          >
            {tabValue}
          </button>
          )
        })}
    </div>
  

    {/* Product section by tab remark name */}
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4">
      {
        productRemark && productRemark?.map((remark) => (
          <ProductCart key={remark._id} product={remark}/>
        ))
      }
    </div>
    </>
  );
};

export default ProductTab;

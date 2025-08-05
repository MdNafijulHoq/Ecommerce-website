import React from "react";
import FilterCard from "./FilterCard";
import ProductCart from "./ProductCart";
import ProductStore from "../../hooks/useProductStore";
import ProductSkeleton from "../../skeleton/ProductSkeleton";
import Empty from "./Empty";

const ProductList = () => {
  const { ListProduct, isProductLoading } = ProductStore();
  return (
    <div className="flex justify-center gap-x-20 mt-10">
      {/* left pert */}
      <div className="max-w-3xl">
      <FilterCard />
      </div>

      {/* Right part */}
      <div className="max-w-4xl">
        {isProductLoading ? (
          <ProductSkeleton />
        ) : ListProduct && ListProduct.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {ListProduct.map((product) => (
              <ProductCart key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <Empty />
        )}
      </div>
    </div>
  );
};

export default ProductList;

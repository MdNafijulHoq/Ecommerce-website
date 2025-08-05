import React, { useEffect } from "react";
import RootLayout from "../../RootLayout/RootLayout";
import ProductStore from "../../../hooks/useProductStore";
import { useParams } from "react-router";
import ProductList from "../../shared/ProductList";

const BrandDetailsProduct = () => {
  const { id } = useParams();

  const { getBrandDetails } = ProductStore();

  useEffect(() => {
    (async () => {
      await getBrandDetails(id);
    })();
  }, [id, getBrandDetails]);

  return (
    <>
      <RootLayout>
        <div className="container mx-auto my-10">
          <h3 className="text-2xl font-bold text-center mb-6 text-gray-800">
            Products by Brand
          </h3>
          <ProductList />
        </div>
      </RootLayout>
    </>
  );
};

export default BrandDetailsProduct;

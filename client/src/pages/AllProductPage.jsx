import React, { useEffect } from 'react';
import RootLayout from '../components/RootLayout/RootLayout';
import ProductStore from '../hooks/useProductStore';
import ProductList from '../components/shared/ProductList';

const AllProductPage = () => {
     const { getAllProducts } = ProductStore();
    
      useEffect(() => {
        (async () => {
          await getAllProducts();
        })();
      }, [getAllProducts]);

    return (
        <>
        <RootLayout>
            <div className="flex flex-col mt-5 mb-5 items-center justify-center text-gray-500 text-2xl font-semibold">
                <h1>All Products</h1>
            </div>
            <ProductList/>
        </RootLayout>
        </>
    );
};

export default AllProductPage;
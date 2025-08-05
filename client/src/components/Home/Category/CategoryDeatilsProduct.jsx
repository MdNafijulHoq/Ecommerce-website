import React, { useEffect } from 'react';
import { useParams } from 'react-router';
import ProductStore from '../../../hooks/useProductStore';
import RootLayout from '../../RootLayout/RootLayout';
import ProductList from '../../shared/ProductList';

const CategoryDeatilsProduct = () => {
    const { id } = useParams(); 

    const { getCategoryDetails } = ProductStore();
  
    useEffect(() => {
      (async () => {
        await getCategoryDetails(id);
      })();
    }, [id, getCategoryDetails]);
    
    return (
        <>
        <RootLayout>
        <div className="container mx-auto my-10">
        <h3 className="text-2xl font-bold text-center mb-6 text-gray-800">Products by Category</h3>

        <ProductList/>

        {/* {isProductLoading ? (
         <ProductSkeleton/>
        ) : categoryDetails && categoryDetails.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {categoryDetails.map((product) => (
              <ProductCart key={product._id} product={product}/>
            ))}
          </div>
        ) : (
          <Empty/>
        )} */}
      </div>
        </RootLayout>
     
        </>
    );
};

export default CategoryDeatilsProduct;
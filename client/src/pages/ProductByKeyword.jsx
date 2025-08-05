import React, { useEffect } from 'react';
import { useParams } from 'react-router';
import ProductStore from '../hooks/useProductStore';
import RootLayout from '../components/RootLayout/RootLayout';
import ProductList from '../components/shared/ProductList';

const ProductByKeyword = () => {
    const { keyword } = useParams();

  const { getProductKeyword } = ProductStore();

  useEffect(() => {
    (async () => {
      await getProductKeyword(keyword);
    })();
  }, [keyword, getProductKeyword]);

    return (
        <RootLayout>
            <ProductList/>
        </RootLayout>
    );
};

export default ProductByKeyword;
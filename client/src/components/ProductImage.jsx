import React from 'react';
import ImageGallery from "react-image-gallery";
import "react-image-gallery/styles/css/image-gallery.css";

const ProductImage = ({product}) => {

    let images=[
      {original:  product?.detail?.img1, thumbnail:  product?.detail?.img1},
      {original:  product?.detail?.img2, thumbnail:  product?.detail?.img2},
      {original: product?.detail?.img3, thumbnail:  product?.detail?.img3},
      {original: product?.detail?.img4, thumbnail:  product?.detail?.img4},
      {original: product?.detail?.img5, thumbnail: product?.detail?.img5},
      {original: product?.detail?.img6, thumbnail:product?.detail?.img7},
      {original: product?.detail?.img7, thumbnail:product?.detail?.img7},
      {original: product?.detail?.img8, thumbnail: product?.detail?.img8},
  ]
      
    
    return (
        <div>
             <ImageGallery autoPlay={true} items={images}/>
        </div>
    );
};

export default ProductImage;
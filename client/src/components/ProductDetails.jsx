import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import ProductStore from "../hooks/useProductStore";
import RootLayout from "./RootLayout/RootLayout";
import ProductImage from "./ProductImage";
import parse from "html-react-parser";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import Review from "./Review";
import CartStore from "../hooks/useCartStore";
import WishStore from "../hooks/useWishStore";

const ProductDetails = () => {
  const { id } = useParams();
  const { details, getDetails, getReviews, reviews } = ProductStore();
  const {
    CartForm,
    CartFormChange,
    isCartSubmit,
    SaveCart,
    getAddedCartItems,
  } = CartStore();

  const {isWishSubmit, SaveWishCart, getAddedWishItems } = WishStore();

  // Cart Item quantity state
  const [quantity, setQuantity] = useState(1);
  const incrementQuantity = () => {
    setQuantity(quantity + 1);
  };
  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const product = details && details.length > 0 ? details[0] : null;

  // Add to cart
  const addToCart = async (productID) => {
    let response = await SaveCart(CartForm, productID, quantity);
    if (response) {
      setQuantity(1);
    }
    await getAddedCartItems();
  };

   // Add to wish
   const addToWish = async (productID) => {
    await SaveWishCart(productID);
    await getAddedWishItems();
  };

 
  useEffect(() => {
    (async () => {
      await getDetails(id);
      await getReviews(id);
    })();
  }, [id, getDetails, getReviews]);

  return (
    <>
      <RootLayout>
        <div className="w-full mt-2 px-4">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Left: Product Images */}

            <div className="lg:w-7/12 p-3">
              <ProductImage product={product} />
            </div>

            {/* Right: Product Details */}
            <div className="lg:w-5/12 p-3">
              <h4 className="text-xl font-semibold">{product?.title}</h4>
              <p className="text-gray-500 text-sm my-1">
                Category: {product?.category?.categoryName}
              </p>
              <p className="text-gray-500 text-sm my-1">
                Brand: {product?.brand?.brandName}
              </p>
              <p className="text-sm my-2">{product?.shortDes}</p>

              {product?.discount ? (
                <span className="text-base font-medium">
                  {" "}
                  $price:{" "}
                  <span className="line-through text-gray-500 mr-2">
                    {product?.price}
                  </span>{" "}
                  ${product?.discountPrice}
                </span>
              ) : (
                <span className="text-base font-medium">
                  $price: {product?.price}
                </span>
              )}

              {/* Selections */}
              <div className="flex flex-wrap mt-4 -mx-2">
                {/* Size */}
                <div className="w-1/3 px-2 mb-4">
                  <label className="text-sm block mb-1">Size</label>
                  <select
                    value={CartForm.size}
                    onChange={(e) => {
                      CartFormChange("size", e.target.value);
                    }}
                    className="w-full border rounded px-3 py-2 text-sm"
                  >
                    <option value="">Size</option>
                    {product?.detail?.size.split(",")?.map((size, index) => {
                      return (
                        <option key={index} value={size}>
                          {size}
                        </option>
                      );
                    })}
                  </select>
                </div>

                {/* Color */}
                <div className="w-1/3 px-2 mb-4">
                  <label className="text-sm block mb-1">Color</label>
                  <select
                    value={CartForm.color}
                    onChange={(e) => {
                      CartFormChange("color", e.target.value);
                    }}
                    className="w-full border rounded px-3 py-2 text-sm"
                  >
                    <option value="">Color</option>
                    {product?.detail?.color.split(",")?.map((color, index) => {
                      return (
                        <option key={index} value={color}>
                          {color}
                        </option>
                      );
                    })}
                  </select>
                </div>

                {/* Quantity */}
                <div className="w-1/3 px-2 mb-4">
                  <label className="text-sm block mb-1">Quantity</label>
                  <div className="flex items-center border rounded overflow-hidden">
                    <button
                      onClick={decrementQuantity}
                      className="px-3 py-2 text-sm bg-gray-100 hover:bg-gray-500"
                    >
                      -
                    </button>
                    <input
                      type="text"
                      value={quantity}
                      className="w-full text-center bg-gray-50 py-2 text-sm outline-none"
                      readOnly
                    />
                    <button
                      onClick={incrementQuantity}
                      className="px-3 py-2 text-sm bg-gray-100 hover:bg-gray-500"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Add to Cart */}
                <div className="w-1/3 px-2 mb-4">
                  <button
                    disabled={!(CartForm.color && CartForm.size)}
                    onClick={async () => await addToCart(product?._id)}
                    className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 text-sm disabled:bg-gray-500"
                  >
                    {isCartSubmit ? "Adding..." : "Add to Cart"}
                  </button>
                </div>

                {/* Add to Wish */}
                <div className="w-1/3 px-2 mb-4">
                  <button onClick={async () => {
                    console.log("id", product?._id)
                    await addToWish(product?._id)
                    }}  className="w-full py-2 rounded text-sm 
                        bg-green-600 text-white hover:bg-green-700">
                  {isWishSubmit ? "Adding Wish..." : " Add to Wish"}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs Section */}
          <div className="mt-6 mb-10">
            <Tabs>
              <TabList>
                <Tab>Specification</Tab>
                <Tab>Review</Tab>
              </TabList>

              <TabPanel>
                <div className="space-y-6">
                  {product?.detail?.des ? (
                    <div className="[&>p]:text-base [&>p]:mb-2 [&>table]:w-full [&>table]:border [&>table]:border-gray-300 [&>table]:rounded-md [&>table]:overflow-hidden [&>td]:border [&>td]:border-gray-200 [&>td]:px-3 [&>td]:py-2 [&>table]:text-sm [&>strong]:text-lg [&>strong]:block [&>strong]:mb-1">
                      {parse(product.detail.des)}
                    </div>
                  ) : (
                    <p>No description available.</p>
                  )}
                </div>
              </TabPanel>
              <TabPanel>
                <Review reviews={reviews} />
              </TabPanel>
            </Tabs>
          </div>
        </div>
      </RootLayout>
    </>
  );
};

export default ProductDetails;

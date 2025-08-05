import React, { useEffect } from "react";
import RootLayout from "./RootLayout/RootLayout";
import CartStore from "../hooks/useCartStore";
import { Link } from "react-router";
import AuthStore from "../hooks/useAuthStore";
import { Trash2 } from "lucide-react";
import Swal from "sweetalert2";

const Cart = () => {
  const {
    CartItems,
    CartTotal,
    isCartSubmit,
    CartVatTotal,
    CartPayableTotal,
    RemoveCartList,
    getAddedCartItems,
    CreateInvoiceRequest,
  } = CartStore();
  const { userProfileDetails, getUserProfile } = AuthStore();

  useEffect(() => {
    (async () => {
      await getUserProfile();
    })();
  }, [getUserProfile]);

  const handleDelete = async (CartID) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    });

    if (result.isConfirmed) {
      await RemoveCartList(CartID);
      await getAddedCartItems();
      Swal.fire({
        title: "Deleted!",
        text: "Your item has been deleted.",
        icon: "success",
      });
    }
  };

  return (
    <>
      <RootLayout>
        <div className="flex flex-col md:flex-row py-16 max-w-6xl w-full px-6 mx-auto">
          <div className="flex-1 max-w-4xl">
            <h1 className="text-3xl font-medium mb-6">
              Shopping Cart{" "}
              <span className="text-sm text-indigo-500">
                {CartItems && CartItems?.length > 0 ? CartItems.length : 0}{" "}
                Items
              </span>
            </h1>

            <div className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 text-base font-medium pb-3">
              <p className="text-left">Product Details</p>
              <p className="text-center">Subtotal</p>
              <p className="text-center">Action</p>
            </div>

            {CartItems && CartItems.length > 0 ? (
              CartItems.map((product) => {
                return (
                  <div
                    key={product._id}
                    className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 items-center text-sm md:text-base font-medium pt-3"
                  >
                    <div className="flex flex-col md:gap-6 gap-3">
                      <div className="cursor-pointer w-36 h-32 flex items-center justify-center border border-gray-300 rounded">
                        <img
                          className="w-full h-full object-cover"
                          src={product.product.image}
                          alt={product.category.categoryName}
                        />
                      </div>
                      <div>
                        <p className="font-semibold">{product.product.title}</p>
                        <div className="font-normal text-gray-500/70">
                          <p>
                            Size: <span>{product.size || "N/A"}</span>
                          </p>
                          <p>
                            Color: <span>{product.color || "N/A"}</span>
                          </p>
                          <div className="flex items-center">
                            <p>Qty: {product.qty}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <p className="text-center">
                      {product?.product?.discount ? (
                        <span>
                          ${product?.product?.discountPrice * product.qty}
                        </span>
                      ) : (
                        <span>${product?.product?.price * product.qty}</span>
                      )}
                    </p>
                    <button
                      onClick={() => {
                        handleDelete(product._id);
                      }}
                      className="cursor-pointer mx-auto hover:text-red-500 transition"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                );
              })
            ) : (
              <div className="flex items-center justify-center h-64 text-gray-500 font-medium">
                <p>No items in the cart</p>
              </div>
            )}

            <Link to="/allproducts">
              <button className="group cursor-pointer flex items-center mt-8 gap-2 text-indigo-500 font-medium">
                <svg
                  width="15"
                  height="11"
                  viewBox="0 0 15 11"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M14.09 5.5H1M6.143 10 1 5.5 6.143 1"
                    stroke="#615fff"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Continue Shopping
              </button>
            </Link>
          </div>

          <div className="max-w-[360px] w-full bg-gray-100/40 p-5 max-md:mt-16 border border-gray-300/70">
            <h2 className="text-xl md:text-xl font-medium">Order Summary</h2>
            <hr className="border-gray-300 my-5" />

            <div className="mb-6">
              <p className="text-sm font-medium uppercase">Delivery Address</p>
              <div className="relative flex justify-between items-start mt-2">
                {userProfileDetails ? (
                  <p className="text-gray-500">
                    {userProfileDetails?.ship_add},{" "}
                    {userProfileDetails?.ship_city},{" "}
                    {userProfileDetails?.ship_state},{" "}
                    {userProfileDetails?.ship_postcode},{" "}
                    {userProfileDetails?.ship_country}{" "}
                  </p>
                ) : (
                  <p className="text-red-500 text-sm">
                    {" "}
                    Please Fillup User Profile Information Before Place Order.Without Profile Information you can't place order.
                  </p>
                )}
              </div>

              <p className="text-sm font-medium uppercase mt-6">
                Payment Method Available
              </p>

              <select className="w-full border border-gray-300 bg-white px-3 py-2 mt-2 outline-none">
                <option value="Online">Online Payment</option>
              </select>
            </div>

            <hr className="border-gray-300" />

            <div className="text-gray-500 mt-4 space-y-2">
              <p className="flex justify-between">
                <span>Total Price</span>
                <span>${CartTotal}</span>
              </p>
              <p className="flex justify-between">
                <span>Vat (0.05)</span>
                <span>${CartVatTotal}</span>
              </p>
              <p className="flex justify-between text-lg font-medium mt-3">
                <span>Payable Amount:</span>
                <span>${CartPayableTotal}</span>
              </p>
            </div>

            <button
              disabled={
                !userProfileDetails || (CartItems && CartItems?.length === 0)
              }
              onClick={async () => {
                await CreateInvoiceRequest();
              }}
              className="w-full py-3 mt-6 cursor-pointer bg-indigo-500 text-white font-medium hover:bg-indigo-600 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {isCartSubmit ? "Place Order....." : "Place Order"}
            </button>
          </div>
        </div>
      </RootLayout>
    </>
  );
};

export default Cart;

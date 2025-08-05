import React, { useEffect } from "react";
import RootLayout from "./RootLayout/RootLayout";
import WishStore from "../hooks/useWishStore";
import { Link } from "react-router";
import Swal from "sweetalert2";

const WishList = () => {
  const { WishItems, getAddedWishItems, RemoveWish } = WishStore();

  useEffect(() => {
    (async () => {
      await getAddedWishItems();
    })();
  }, [getAddedWishItems]);

  const remove = async (productId) => {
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
      await RemoveWish(productId);
      await getAddedWishItems();
      Swal.fire({
        title: "Deleted!",
        text: "Your wish item has been deleted.",
        icon: "success",
      });
    }
  };

  return (
    <RootLayout>
      <div className="px-4 mt-10 mb-14">
        {WishItems && WishItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 place-items-center">
            {WishItems.map((item) => (
              <div
                key={item._id}
                className="relative bg-white/5 backdrop-blur-md border border-white/10 rounded-lg overflow-hidden shadow-md w-full max-w-sm"
              >
                <img
                  src={item?.product?.image}
                  alt="wishlist-product"
                  className="w-full h-64 object-cover"
                />
                <div className="absolute bottom-0 w-full flex justify-between items-center bg-black/50 px-4 py-3 backdrop-blur-sm">
                  <Link to={`/details/${item?.productId}`}>
                    <button className="text-sm text-white bg-teal-600 hover:bg-teal-700 px-4 py-1 rounded-full">
                      See Details
                    </button>
                  </Link>
                  <button
                    onClick={() => remove(item?.productId)}
                    className="text-sm text-white bg-red-600 hover:bg-red-700 px-4 py-1 rounded-full"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex items-center justify-center h-[60vh]">
            <div className="text-center">
              <div className="mx-auto w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <svg
                  className="w-10 h-10 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-800">
                No wishes yet
              </h3>
              <p className="text-gray-500 text-sm">
                Your wish list is currently empty. Start adding your favorites!
              </p>
            </div>
          </div>
        )}
      </div>
    </RootLayout>
  );
};

export default WishList;

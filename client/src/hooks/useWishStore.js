import axios from "axios";
import toast from "react-hot-toast";
import { create } from "zustand";

const WishStore = create((set) => ({
  isWishSubmit: false,
  SaveWishCart: async (productID) => {
    set({ isWishSubmit: true });
    try {
      let response = await axios.put(
        "https://ecommerce-server-six-nu.vercel.app/ecommerce/api/SaveWishList",
        {
          productId: productID,
        },
        {
          withCredentials: true,
        }
      );
      console.log("wish", response);
      if (response.data.status === "success") {
        toast.success("Wish Item Added");
        return true;
      }
    } catch (error) {
      console.log("Error Saving Wish Cart", error.message);
    } finally {
      set({ isWishSubmit: false });
    }
  },

  WishItems: null,
  WishitemCount: 0,
  getAddedWishItems: async () => {
    try {
      let response = await axios.get(
        "https://ecommerce-server-six-nu.vercel.app/ecommerce/api/WishListDetail",
        {
          withCredentials: true,
        }
      );
      if (response.data.status === "success") {
        set({ WishItems: response.data.data });
        set({ WishitemCount: response.data.data.length });
      }
    } catch (error) {
      console.log("Error Saving Wish Cart", error.message);
    }
  },

  RemoveWish: async (productId) => {
    try {
      await axios.delete(
        "https://ecommerce-server-six-nu.vercel.app/ecommerce/api/RemoveWishList",
        {
          data: { productId },
          withCredentials: true,
        }
      );

      toast.success("Wish Item Removed");
    } catch (error) {
      console.log("Error Saving Wish Cart", error.message);
    }
  },
}));

export default WishStore;

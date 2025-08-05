import axios from "axios";
import toast from "react-hot-toast";
import { create } from "zustand";

const CartStore = create((set) => ({
  CartForm: { productID: "", color: "", size: "" },
  CartFormChange: (name, value) => {
    set((state) => ({
      CartForm: {
        ...state.CartForm,
        [name]: value,
      },
    }));
  },

  isCartSubmit: false,

  SaveCart: async (CartForm, productID, quantity) => {
    set({ isCartSubmit: true });
    try {
      CartForm.productId = productID;
      CartForm.qty = quantity;
      let response = await axios.post(
        "https://ecommerce-server-six-nu.vercel.app/ecommerce/api/CreateCartList",
        CartForm,
        {
          withCredentials: true,
        }
      );
      if (response.data.status === "success") {
        toast.success("Cart Item Added");
        return true;
      } else {
        toast.error("Please select color and size");
      }
    } catch (error) {
      console.log("Error Saving Cart", error.message);
    } finally {
      set({ isCartSubmit: false });
      set({
        CartForm: { productID: "", color: "", size: "" },
      });
    }
  },

  CartItems: null,
  CartitemCount: 0,
  CartTotal: 0,
  CartVatTotal: 0,
  CartPayableTotal: 0,
  getAddedCartItems: async () => {
    try {
      let response = await axios.get(
        "https://ecommerce-server-six-nu.vercel.app/ecommerce/api/DetailsCartList",
        {
          withCredentials: true,
        }
      );
      if (response.data.status === "success") {
        set({ CartItems: response.data.data });
        set({ CartitemCount: response.data.data.length });
        let total = 0;
        let vat = 0;
        let payable = 0;
        response.data.data.forEach((item) => {
          if (item.product.discount === true) {
            total =
              total + parseInt(item.qty) * parseInt(item.product.discountPrice);
          } else {
            total = total + parseInt(item.qty) * parseInt(item.product.price);
          }
        });

        vat = total * 0.05;
        payable = vat + total;
        set({ CartTotal: total });
        set({ CartVatTotal: vat });
        set({ CartPayableTotal: payable });
      }
    } catch (error) {
      console.log("Error Saving Cart", error.message);
    }
  },

  RemoveCartList: async (cartID) => {
    try {
      await axios.delete(
        "https://ecommerce-server-six-nu.vercel.app/ecommerce/api/DeleteCartList",
        {
          data: { id: cartID }, // Request payload
          withCredentials: true, // Credentials option
        }
      );
    } catch (error) {
      console.log("Error Saving Cart", error.message);
    }
  },

  CreateInvoiceRequest: async () => {
    try {
      set({ isCartSubmit: true });
      let res = await axios.get(
        "https://ecommerce-server-six-nu.vercel.app/ecommerce/api/CreateInvoice",
        {
          withCredentials: true,
        }
      );
      console.log("gateway url", res.data);
      window.location.href = res.data.data.GatewayPageURL;
      return true;
    } catch (error) {
      console.log("Error Saving Cart", error.message);
    } finally {
      set({ isCartSubmit: false });
    }
  },

  InvoiceList: null,
  InvoiceListRequest: async () => {
    try {
      let res = await axios.get(
        `https://ecommerce-server-six-nu.vercel.app/ecommerce/api/InvoiceList`,
        {
          withCredentials: true,
        }
      );
      set({ InvoiceList: res.data["data"] });
    } catch (error) {
      console.log("Error Saving Cart", error.message);
    }
  },

  InvoiceDetails: null,
  InvoiceDetailsRequest: async (id) => {
    try {
      let res = await axios.get(
        `https://ecommerce-server-six-nu.vercel.app/ecommerce/api/InvoiceProductList/${id}`,
        {
          withCredentials: true,
        }
      );
      set({ InvoiceDetails: res.data["data"] });
    } catch (error) {
      console.log("Error Saving Cart", error.message);
    }
  },
}));

export default CartStore;

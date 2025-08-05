import axios from "axios";
import { create } from "zustand";

const ProductStore = create((set) => ({
  brands: null,
  categories: null,
  sliders: null,
  productRemarkTab: null,
  productRemark: null,
  isProductLoading: false,

  getBrands: async () => {
    set({ isProductLoading: true });
    try {
      const response = await axios.get(
        "https://ecommerce-server-six-nu.vercel.app/ecommerce/api/ProductBrandList"
      );
      if (response.data.status === "success") {
        set({ brands: response.data.data });
      }
    } catch (err) {
      console.error(err);
    } finally {
      set({ isProductLoading: false });
    }
  },

  getCategories: async () => {
    set({ isProductLoading: true });
    try {
      const response = await axios.get(
        "https://ecommerce-server-six-nu.vercel.app/ecommerce/api/ProductCategoryList"
      );
      if (response.data.status === "success") {
        set({ categories: response.data.data });
      }
    } catch (err) {
      console.error(err);
    } finally {
      set({ isProductLoading: false });
    }
  },

  getSliders: async () => {
    set({ isProductLoading: true });
    try {
      const response = await axios.get(
        "https://ecommerce-server-six-nu.vercel.app/ecommerce/api/ProductSliderList"
      );
      if (response.data.status === "success") {
        set({ sliders: response.data.data });
      }
    } catch (err) {
      console.error(err);
    } finally {
      set({ isProductLoading: false });
    }
  },

  getProductRemarkTab: async () => {
    set({ isProductLoading: true });
    try {
      const response = await axios.get(
        "https://ecommerce-server-six-nu.vercel.app/ecommerce/api/AllProductsList"
      );
      if (response.data.status === "success") {
        set({ productRemarkTab: response.data.data });
      }
    } catch (err) {
      console.error(err);
    } finally {
      set({ isProductLoading: false });
    }
  },

  getProductRemark: async (remark) => {
    set({ isProductLoading: true });
    try {
      const response = await axios.get(
        `https://ecommerce-server-six-nu.vercel.app/ecommerce/api/ProductListByRemark/${remark}`
      );
      if (response.data.status === "success") {
        set({ productRemark: response.data.data });
      }
    } catch (err) {
      console.error(err);
    } finally {
      set({ isProductLoading: false });
    }
  },

  ListProduct: null,
  getAllProducts: async () => {
    set({ isProductLoading: true });
    set({ ListProduct: null });
    try {
      let response = await axios.get(
        "https://ecommerce-server-six-nu.vercel.app/ecommerce/api/AllProduct"
      );
      if (response.data.status === "success") {
        set({ ListProduct: response.data.data });
      }
    } catch (error) {
      console.error(error);
    } finally {
      set({ isProductLoading: false });
    }
  },

  getBrandDetails: async (id) => {
    set({ isProductLoading: true });
    set({ ListProduct: null });
    try {
      let response = await axios.get(
        `https://ecommerce-server-six-nu.vercel.app/ecommerce/api/ProductListByBrand/${id}`
      );
      if (response.data.status === "success") {
        set({ ListProduct: response.data.data });
      }
    } catch (error) {
      console.error(error);
    } finally {
      set({ isProductLoading: false });
    }
  },

  getCategoryDetails: async (id) => {
    set({ isProductLoading: true });
    set({ ListProduct: null });
    try {
      let response = await axios.get(
        `https://ecommerce-server-six-nu.vercel.app/ecommerce/api/ProductListByCategory/${id}`
      );
      if (response.data.status === "success") {
        set({ ListProduct: response.data.data });
      }
    } catch (error) {
      console.error(error);
    } finally {
      set({ isProductLoading: false });
    }
  },

  getProductKeyword: async (keyword) => {
    set({ isProductLoading: true });
    set({ ListProduct: null });
    try {
      const response = await axios.get(
        `https://ecommerce-server-six-nu.vercel.app/ecommerce/api/ProductListByKeyword/${keyword}`
      );
      if (response.data.status === "success") {
        set({ ListProduct: response.data.data });
      }
    } catch (err) {
      console.error(err);
    } finally {
      set({ isProductLoading: false });
    }
  },

  getFilterRequest: async (postBody) => {
    set({ isProductLoading: true });
    set({ ListProduct: null });
    try {
      const response = await axios.post(
        "https://ecommerce-server-six-nu.vercel.app/ecommerce/api/ProductListByFilter",
        postBody
      );
      if (response.data.status === "success") {
        set({ ListProduct: response.data.data });
      }
    } catch (err) {
      console.error(err);
    } finally {
      set({ isProductLoading: false });
    }
  },

  SearchKeyword: "",
  setSearchKeyword: async (keyword) => {
    set({ SearchKeyword: keyword });
  },

  details: null,
  getDetails: async (id) => {
    set({ isProductLoading: true });
    try {
      const response = await axios.get(
        `https://ecommerce-server-six-nu.vercel.app/ecommerce/api/ProductDetails/${id}`
      );
      if (response.data.status === "success") {
        set({ details: response.data.data });
      }
    } catch (err) {
      console.error(err);
    } finally {
      set({ isProductLoading: false });
    }
  },

  reviews: null,
  getReviews: async (id) => {
    set({ isProductLoading: true });
    try {
      const response = await axios.get(
        `https://ecommerce-server-six-nu.vercel.app/ecommerce/api/ProductListByReview/${id}`
      );
      if (response.data.status === "success") {
        set({ reviews: response.data.data });
      }
    } catch (err) {
      console.error(err);
    } finally {
      set({ isProductLoading: false });
    }
  },
}));

export default ProductStore;

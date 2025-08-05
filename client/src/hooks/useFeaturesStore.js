import { create } from "zustand";
import axios from "axios";

const FeatureStore = create((set) => ({
  features: null,
  isLoading: false,
  getFeatures: async () => {
    set({ isLoading: true });
    try {
      const response = await axios.get(
        "https://ecommerce-server-six-nu.vercel.app/ecommerce/api/FeatureList"
      );
      if (response.data.status === "success") {
        set({ features: response.data.data });
      }
    } catch (err) {
      console.error(err);
    } finally {
      set({ isLoading: false });
    }
  },
}));

export default FeatureStore;

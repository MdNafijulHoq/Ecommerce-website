import { create } from "zustand";
import axios from "axios";
import toast from "react-hot-toast";

const AuthStore = create((set) => ({
  AuthUser: null,
  IsSingingUp: false,
  IsSigninIn: false,
  IsCheckAuth: false,

  CheckUser: async () => {
    set({ IsCheckAuth: true });
    try {
      const response = await axios.get(
        "https://ecommerce-server-six-nu.vercel.app/ecommerce/api/CheckUser",
        {
          withCredentials: true,
        }
      );
      if (response.data.status === "success") {
        set({ AuthUser: response.data.data });
      } else {
        set({ AuthUser: null });
      }
    } catch (error) {
      console.log(error.message);
      set({ AuthUser: null });
    } finally {
      set({ IsCheckAuth: false });
    }
  },

  signUp: async (data) => {
    set({ IsSingingUp: true });
    try {
      let response = await axios.post(
        "https://ecommerce-server-six-nu.vercel.app/ecommerce/api/UserRegistration",
        data,
        {
          withCredentials: true,
        }
      );
      if (response.data.status === "success") {
        toast.success("Sign Up Success");
        set({ AuthUser: response.data.data });
        await AuthStore.getState().CheckUser();
      } else {
        toast.error("User Already Exist");
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      set({ IsSingingUp: false });
    }
  },

  signIn: async (data) => {
    set({ IsSigninIn: true });
    try {
      let response = await axios.post(
        "https://ecommerce-server-six-nu.vercel.app/ecommerce/api/UserSignIn",
        data,
        {
          withCredentials: true,
        }
      );
      if (response.data.status === "success") {
        toast.success("Sign In Success");
        set({ AuthUser: response.data.data });
        await AuthStore.getState().CheckUser();
      } else {
        toast.error("Invalid Credentials");
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      set({ IsSigninIn: false });
    }
  },

  logOut: async () => {
    try {
      await axios.get(
        "https://ecommerce-server-six-nu.vercel.app/ecommerce/api/UserLogOut",
        {
          withCredentials: true,
        }
      );
      set({ AuthUser: null });
      toast.success("Logged Out Success");
    } catch (error) {
      toast.error(error.message);
    }
  },

  ProfileForm: {
    cus_name: "",
    cus_add: "",
    cus_city: "",
    cus_country: "",
    cus_fax: "",
    cus_phone: "",
    cus_postcode: "",
    cus_state: "",
    ship_add: "",
    ship_city: "",
    ship_country: "",
    ship_name: "",
    ship_phone: "",
    ship_postcode: "",
    ship_state: "",
  },
  ProfileFormChange: (name, value) => {
    set((state) => ({
      ProfileForm: {
        ...state.ProfileForm,
        [name]: value,
      },
    }));
  },

  userProfileDetails: null,
  IsPorfileLoading: false,
  getUserProfile: async () => {
    set({ IsPorfileLoading: true });
    try {
      let response = await axios.get(
        "https://ecommerce-server-six-nu.vercel.app/ecommerce/api/ReadProfile",
        {
          withCredentials: true,
        }
      );
      if (response.data.status === "success") {
        set({ userProfileDetails: response.data.data[0] });
        set({ ProfileForm: response.data.data[0] });
      }
    } catch (error) {
      console.error(error.message);
    } finally {
      set({ IsPorfileLoading: false });
    }
  },

  getProfileSave: async (postBody) => {
    set({ IsPorfileLoading: true });
    try {
      set({ userProfileDetails: null });
      let response = await axios.post(
        "https://ecommerce-server-six-nu.vercel.app/ecommerce/api/CreateProfile",
        postBody,
        {
          withCredentials: true,
        }
      );
      if (response.data.status === "success") {
        toast.success("Profile Updated");
        set({ userProfileDetails: response.data.data[0] });
        set({ ProfileForm: response.data.data[0] });
      }
    } catch (error) {
      console.error(error.message);
    } finally {
      set({ IsPorfileLoading: false });
    }
  },
}));

export default AuthStore;

import { BrowserRouter, Route, Routes } from "react-router";
import ErrorPage from "./pages/ErrorPage";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import HomePage from "./pages/HomePage";
import AllProductPage from "./pages/AllProductPage";
import BrandDetailsProduct from "./components/Home/Brand/BrandDetailsProduct";
import CategoryDeatilsProduct from "./components/Home/Category/CategoryDeatilsProduct";
import { Toaster } from "react-hot-toast";
import AuthStore from "./hooks/useAuthStore";
import { useEffect } from "react";
import { HashLoader } from "react-spinners";
import PrivateRoute from "./PrivateRoute/PrivateRoute";
import ProductByKeyword from "./pages/ProductByKeyword";
import ProductDetails from "./components/ProductDetails";
import UserProfile from "./components/UserProfile/UserProfile";
import WishList from "./components/WishList";
import Cart from "./components/Cart";
import OrderPage from "./components/OrderPage";
import OrderDetails from "./components/OrderDetails";

function App() {
  const { AuthUser, CheckUser, IsCheckAuth } = AuthStore();

  useEffect(() => {
    CheckUser();
  }, [CheckUser]);

  if (IsCheckAuth && !AuthUser) {
    return (
      <div className="flex justify-center items-center h-screen">
        <HashLoader color="#209acb" size={70} />
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/allproducts" element={<AllProductPage />} />
        <Route
          path="/brand/brandDetails/:id"
          element={<BrandDetailsProduct />}
        />
        <Route
          path="/category/categoryDetails/:id"
          element={<CategoryDeatilsProduct />}
        />
        <Route path="/by-keyword/:keyword" element={<ProductByKeyword />} />
        <Route
          path="/details/:id"
          element={
            <PrivateRoute>
              <ProductDetails />
            </PrivateRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <PrivateRoute>
              <UserProfile />
            </PrivateRoute>
          }
        />
        <Route
          path="/wishList"
          element={
            <PrivateRoute>
              <WishList />
            </PrivateRoute>
          }
        />
        <Route
          path="/CartList"
          element={
            <PrivateRoute>
              <Cart />
            </PrivateRoute>
          }
        />
        <Route
          path="/orders"
          element={
            <PrivateRoute>
              <OrderPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/invoice/:id"
          element={
            <PrivateRoute>
              <OrderDetails />
            </PrivateRoute>
          }
        />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="*" element={<ErrorPage />} />
      </Routes>
      <Toaster />
    </BrowserRouter>
  );
}

export default App;

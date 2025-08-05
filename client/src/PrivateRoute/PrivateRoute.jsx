import React from "react";
import AuthStore from "../hooks/useAuthStore";
import { Navigate, useLocation } from "react-router";

const PrivateRoute = ({ children }) => {
  const { AuthUser } = AuthStore();
  const location = useLocation();

  if (AuthUser) return children;
  return <Navigate to="/signin" state={location?.pathname} replace={true} />;
};

export default PrivateRoute;

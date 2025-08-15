import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

const ProtectedRoute = ({ children }) => {
  const { isUserLogged } = useAuth();
  return isUserLogged ? children : <Navigate to="/" replace />;
};

export default ProtectedRoute;

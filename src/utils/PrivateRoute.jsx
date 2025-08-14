import React from "react";
import { Navigate } from "react-router-dom";

function PrivateRoute({ children }) {
  const user = localStorage.getItem("token");
  if (user) {
    return children;
  }
  return <Navigate to={"/login"}></Navigate>;
}

export default PrivateRoute;

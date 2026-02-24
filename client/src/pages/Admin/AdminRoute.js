import React from "react";
import { Navigate } from "react-router-dom";

function AdminRoute({ children }) {
  const admin = localStorage.getItem("adminData");
  if (!admin) {
    return <Navigate to="/admin" replace />;
  }
  return children;
}

export default AdminRoute;

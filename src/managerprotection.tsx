import { Outlet, Navigate } from "react-router";
import React, { useContext } from "react";
import AuthContext from "./Context/AuthContext";

const ManagerRouteProtection: React.FC = () => {
  const { auth, loading, role } = useContext(AuthContext);


  if (loading) {
    return <div>Checking authentication ...</div>;
  }

  if (!auth.authenticated) {
    return <Navigate to="/"  />;
  }

  if (role === "manager" || role ==='agent') {
    return <Outlet />;
  }

  return <Navigate to="/" replace />;
};

export default ManagerRouteProtection;

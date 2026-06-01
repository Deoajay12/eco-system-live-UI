import React from "react";
import { Outlet } from "react-router-dom";

const TendersLayout = () => {
  return (
    <div>
      <Outlet></Outlet>
    </div>
  );
};

export default TendersLayout;

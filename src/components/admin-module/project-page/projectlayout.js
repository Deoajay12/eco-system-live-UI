import React from "react";
import { Outlet } from "react-router-dom";

const ProjectLayout = () => {
  return (
    <div>
      <Outlet></Outlet>
    </div>
  );
};

export default ProjectLayout;
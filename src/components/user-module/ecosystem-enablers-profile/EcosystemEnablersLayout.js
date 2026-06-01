import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../../home-module/navbar-page/Navbar";


const EcosystemEnablersLayout = () => {
    return (
        <div className="bg-color"> 
        <Navbar/>
            <Outlet></Outlet>
        </div>

    );
};


export default EcosystemEnablersLayout
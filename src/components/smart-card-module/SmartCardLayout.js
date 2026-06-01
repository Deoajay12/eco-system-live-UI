import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../home-module/navbar-page/Navbar'

const SmartCardLayout = () => {
    return (
        <div>
            <Navbar />
            <Outlet></Outlet>
        </div>
    )
}

export default SmartCardLayout
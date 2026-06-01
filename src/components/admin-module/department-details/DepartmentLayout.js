import React from 'react'
import { Outlet } from 'react-router-dom'

const DepartmentLayout = () => {
  return (
    <div>
        <Outlet></Outlet>
    </div>
  )
}

export default DepartmentLayout
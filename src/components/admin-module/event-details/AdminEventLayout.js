import React from 'react'
import { Outlet } from 'react-router-dom'

const AdminEventLayout = () => {
  return (
    <div>
      <Outlet></Outlet>
    </div>
  )
}

export default AdminEventLayout
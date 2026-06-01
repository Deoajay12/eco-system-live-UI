import React from 'react'
import { Outlet } from 'react-router-dom'

const PopupLayout = () => {
  return (
    <div>
      <Outlet></Outlet>
    </div>
  )
}

export default PopupLayout

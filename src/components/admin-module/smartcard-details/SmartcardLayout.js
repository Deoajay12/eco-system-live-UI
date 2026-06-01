import React from 'react'
import { Outlet } from 'react-router-dom'

const SmartcardLayout = () => {
  return (
    <div>
    <div><Outlet></Outlet></div>
  </div>
  )
}

export default SmartcardLayout
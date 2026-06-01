import React from 'react'
import { Outlet } from 'react-router-dom'

const BudgetLayout = () => {
  return (
    <div><Outlet></Outlet></div>
  )
}

export default BudgetLayout
import React from 'react'
import { Outlet } from 'react-router-dom'
import AdminSupportFilters from '../AdminSupportFilters'

const TeamSupportLayout = () => {
    return (
        <div>
            {/* <AdminSupportFilters name={'team'}/> */}
            <Outlet></Outlet>
        </div>
    )
}

export default TeamSupportLayout
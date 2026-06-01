import React from 'react'
import { Outlet } from 'react-router-dom'

const MeetingLayout = () => {
    return (
        <div className='meetimg-bg'><Outlet></Outlet></div>
    )
}

export default MeetingLayout
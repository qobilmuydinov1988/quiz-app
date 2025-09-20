import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'
function MainLayout() {
  return (
    <div className='MainLayout'>
        <header>
           <Navbar/>
        </header>
    <main>
        <Outlet/>
    </main>
    </div>
  )
}

export default MainLayout
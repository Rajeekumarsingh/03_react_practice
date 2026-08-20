import React from 'react'
import { NavLink } from 'react-router-dom'
import logoImg from '../public/logo.png'
const Navbar = () => {
  return (
    <div>
        <nav className='flex gap-5 items-center bg-gray-600 shadow-2xl border-b-2'>
            <div className='w-14 h-14 rounded-md'><img src={logoImg} alt="" className='w-full rounded-md' /></div>
            <div className='flex gap-3 text-2xl'>
                <NavLink className={({isActive})=>isActive ? 'text-yellow-600 font-medium' : ''} to={'/'}>Home</NavLink>
                <NavLink to={'/products'} 
                className={({isActive})=>isActive ? 'text-yellow-600' : ''}>Products</NavLink>
            </div>
        </nav>
      


    </div>
  )
}

export default Navbar

import React from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'

const Navbar = () => {
  return (
   <nav className="navbar">
      <h2 className="logo">MyStore</h2>
      <div className="nav-links">
        <Link to={'/Home'}>Home</Link>
        <Link to={'/Addproduct'}>AddProduct</Link>
        <Link to={'/product'}>Product</Link>
        <Link to={'/login'}>Login</Link>
      </div>
    </nav>
  )
}

export default Navbar
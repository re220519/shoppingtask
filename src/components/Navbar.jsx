import React from 'react'
import './Navbar.css';
import { NavLink } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
function Navbar() {
    const cartItems=useSelector((state)=>state.cart.items)
    const navigate=useNavigate()
    const isLoggedIn=localStorage.getItem("isLoggedIn")
    
    function handleLogout(){
        localStorage.removeItem("isLoggedIn")
        navigate("/login")
    }
  return (
   <>
   <div className='Navbar'> 
    <h2 className='logo'>ShoppingApp</h2>
    <div className='Nav-links'>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/product">Product</NavLink>
        {!isLoggedIn &&
        <NavLink to="/login">Login</NavLink>
            }
        {isLoggedIn && 
        <>
        <NavLink to="/dashboard">Dashboard</NavLink>
        <button onClick={handleLogout}>Logout</button>
        </>}
         <NavLink to="/cart">Cart ({cartItems.length})</NavLink>
    </div>

   </div>
   </>
  )
}

export default Navbar
//rafce
import React, {useState} from 'react'
import './Navbar.css'
import {assets} from '../../imgs/assets'

const Navbar = () => {

    const [menu, setMenu]= useState("Home");
    //when the state is menu, the second <li> tag will get the active class name and for other tags empty class name...default is home. so in css, we design the "active". If we are in home page, it will underline the home bar. upon "onclick" change the Menu status, and then give that bar the active className and apply .active css 
  return (
    <div className='Navbar'>
      <img src= {assets.logo} alt="" className="logo"/>
      <ul className="navbar-menu">
        <li onClick={() => setMenu("Home")} className={menu==="Home"? "active" :""}>Home</li>
        <li onClick={() => setMenu("Menu")} className={menu==="Menu"? "active" :""} >Menu</li>
        <li onClick={() => setMenu("Mobile App")} className={menu==="Mobile App"? "active" :""}>Mobile App</li>
        <li onClick={() => setMenu("Contact Us")} className={menu==="Contact Us"? "active" :""}>Contact Us</li>
      </ul>
      <div className="navbar-right">
        <img src={assets.search_icon}/>
        <div class ="navbar-search-icon">
            <img src={assets.basket_icon}></img>
            <div className="dot"></div>
        </div>
        <button className="button">sign in</button>
      </div>
    </div>
  )
}

export default Navbar



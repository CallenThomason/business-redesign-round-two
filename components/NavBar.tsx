import React from 'react'
import NavLink from './NavLink'
import Image from "next/image"

const NavBar = () => {
  return (
    <nav className="flex bg-[#0B0B0B] text-white gap-4 px-8 py-4">
       <Image 
       src={"/JBLogo.png"}
       alt="JB AutoGlass Logo"
       width={91}
       height={44}
       />
        <div className="mx-auto p-2"> 
        <NavLink href="/">HOME</NavLink>
        <NavLink href="/services">SERVICES</NavLink>
        <NavLink href="/about">ABOUT</NavLink>
        <NavLink href="/reviews">REVIEWS</NavLink>
        <NavLink href="/contact">CONTACT</NavLink>
       </div>
       <p className="text-2xl my-auto italic text-[#FDE047] text-[56px]">(209)662-0840</p>
    </nav>
  )
}

export default NavBar

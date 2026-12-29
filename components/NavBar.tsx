"use client"

import React from 'react'
import NavLink from './NavLink'
import Image from "next/image"
import { Button } from './ui/button'
import Link from 'next/link'
import { usePathname } from 'next/navigation'


const NavBar = () => {
    const pathname = usePathname(); 
   
  return (
    <nav className="flex bg-[#0B0B0B] text-white gap-4 px-20 py-4 border-b border-[#2A2A2A]">
       <Image 
       src={"/JBLogo.png"}
       alt="JB AutoGlass Logo"
       width={91}
       height={44}
       />
        <div className="mx-auto p-2 my-auto "> 
        <NavLink href="/">HOME</NavLink>
        <NavLink href="/services">SERVICES</NavLink>
        <NavLink href="/about">ABOUT</NavLink>
        <NavLink href="/reviews">REVIEWS</NavLink>
        <NavLink href="/contact">CONTACT</NavLink>
       </div>
       <p className="text-2xl my-auto italic text-[#FDE047] text-[56px] font-bold">(209)662-0840</p>
       <Link className={pathname === "/contact" ? "bg-white text-[#0B0B0B] text-lg rounded-4xl my-auto px-6 py-4 hover:bg-[#0B0B0B] hover:text-white" : "bg-[#FDE047] text-[#0B0B0B] text-lg rounded-4xl my-auto px-6 py-4 "} href="/contact">{pathname === "/contact" ? "Send Another": "Free Quote"}</Link>
    </nav>
  )
}

export default NavBar

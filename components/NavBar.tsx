"use client"

import React, { useState } from 'react'
import NavLink from './NavLink'
import Image from "next/image"
import { Button } from './ui/button'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'


const NavBar = () => {
    const pathname = usePathname(); 
    const [menuOpen, setMenuOpen] = useState(false); 
   
  return (
    <nav className="flex bg-[#0B0B0B] text-white gap-4 px-20 py-4 border-b border-[#2A2A2A] justify-between">
       <Image 
       src={"/JBLogo.png"}
       alt="JB AutoGlass Logo"
       width={91}
       height={44}
       className={menuOpen ? "hidden": ""}
       />
        <div className="hidden md:flex mx-auto p-2 my-auto "> 
        <NavLink href="/">HOME</NavLink>
        <NavLink href="/services">SERVICES</NavLink>
        <NavLink href="/about">ABOUT</NavLink>
        <NavLink href="/reviews">REVIEWS</NavLink>
        <NavLink href="/contact">CONTACT</NavLink>
       </div>
       <p className="hidden md:flex text-2xl my-auto italic text-[#FDE047] text-[56px] font-bold">(209)662-0840</p>
       <Link className={pathname === "/contact" ? "bg-white hidden md:flex text-[#0B0B0B] text-lg rounded-4xl my-auto px-6 py-4 hover:bg-[#0B0B0B] hover:text-white" : "bg-[#FDE047] hidden md:flex text-[#0B0B0B] text-lg rounded-4xl my-auto px-6 py-4 "} href="/contact">{pathname === "/contact" ? "Send Another": "Free Quote"}</Link>
    <div className="flex gap-4">
     <Link href="/contact" className="my-auto md:hidden">
      <Image 
       src={"/phone.png"}
       alt="JB AutoGlass Logo"
       width={1536}
       height={1024}
       className={menuOpen ? "hidden ": "bg-[#FDE047] w-[45px] p-2 rounded-2xl "}
       /></Link>
       <button
       onClick={() => setMenuOpen(!menuOpen)}
       className="md:hidden text-white "
       aria-label={menuOpen ? "Close menu" : "Open menu"}
       aria-expanded={menuOpen}
       >{menuOpen ? <X size={30}/> : <Menu size ={30} />}</button>
        </div>
       {menuOpen && (
         <div className="bg-[#0B0B0B] border-b border-[#2A2A2A] flex flex-col items-center gap-6 py-8 "> 
        <NavLink href="/">HOME</NavLink>
        <NavLink href="/services">SERVICES</NavLink>
        <NavLink href="/about">ABOUT</NavLink>
        <NavLink href="/reviews">REVIEWS</NavLink>
        <NavLink href="/contact">CONTACT</NavLink>
       </div>
       )}
    </nav>
  )
}

export default NavBar

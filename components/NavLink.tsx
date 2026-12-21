"use client"
import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavLinkProps{
    href: string; 
    children: React.ReactNode; 
}
const NavLink = ({href, children}: NavLinkProps) => {
    const pathname = usePathname(); 
    const isActive = pathname === href; 
  return (
    <Link href={href} className={isActive ? " border-b-2 border-[#FDE047] p-2 text-white" : "p-2"}>{children}</Link>
  )
}

export default NavLink

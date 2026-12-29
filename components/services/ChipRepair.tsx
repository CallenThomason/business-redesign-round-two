"use client"
import Link from 'next/link'
import { usePathname } from 'next/navigation';
import React from 'react'

const ChipRepair = () => {
    const pathname = usePathname(); 
  return (
    <div className="grid grid-cols-3 bg-[#FACC15] h-[325] py-30">
      <div className="col-span-2">
        <p className="leading-none mx-[40]">INSURANCE CLAIMS WELCOME</p>
        <h3 className="italic text-[64px] mx-[40] font-[800] leading-none">CHIP REPAIR IS OFTEN $0 TO YOU.</h3>
        <p className="leading-none mx-[40] text-[20px] font-[400]">Most insurance covers chip repair in full. We make the claim call with you, then come fix it.</p>
      </div>
      <div className="my-auto ">
         <Link className= " text-[white] text-lg rounded-4xl my-auto px-6 py-4 bg-[#0B0B0B] hover:text-white" href="/contact">Start a claim quote</Link>
      </div>
    </div>
  )
}

export default ChipRepair

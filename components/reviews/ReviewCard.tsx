import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { ReviewDef } from '@/types/serviceType';
import Image from "next/image"


interface ReviewCardProps{
    review: ReviewDef
}

const ReviewCard = ({review}: ReviewCardProps) => {
  return (
   <Card className={review.dark ? "bg-[#0B0B0B] text-white rounded-sm" : "text-[#A3A19B]"} >
        <CardHeader className="flex justify-between">
             
             <Image
                          src={"/stars.png"}
                          alt="JB AutoGlass Logo"
                          width={2172}
                          height={724}
                          className="w-25"
                        ></Image>
                        <p className={review.dark ? "my-auto bg-[#FDE047] rounded-2xl p-2 text-[#0B0B0B]" : "border border-[#DEDAD0] my-auto bg-[#F4F2EC] rounded-2xl p-2 text-[#0B0B0B]"}>{review.note}</p>
           </CardHeader>
            <CardContent>
              
              <p className="">{review.text}</p>
               <p className="text-[#FDE047]">-- <span className={review.dark ? "text-white" : "text-[#0B0B0B]"}>{review.author}</span></p>
            </CardContent>
        
        
    </Card>
  )
}

export default ReviewCard

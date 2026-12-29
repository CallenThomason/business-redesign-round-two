import { chooseDef } from '@/types/serviceType'
import React from 'react'
import { CardContent, CardHeader, CardTitle } from '../ui/card';
import Image from "next/image"
interface ChooseCardProps{
   guarantee: chooseDef;  
}

const ChooseCard = ({guarantee}: ChooseCardProps) => {
  return (
    <CardHeader>
          
            <CardTitle className="mt-2">
               <div className="flex gap-4">
                <Image
                
                src={"/yellowCheck.png"}
                alt="checkmark"
                width={14}
                height={14}
                className=" bg-[#0B0B0B] rounded-2xl h-7 w-7"
                />
                {guarantee.title}
                </div>
            </CardTitle>
            <CardContent>
              <p className="border-b py-2 pb-4 ">{guarantee.text}</p>  
              
            </CardContent>
        </CardHeader>
  )
}

export default ChooseCard

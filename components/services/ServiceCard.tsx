import { serviceDef } from '@/types/serviceType'
import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

interface ServiceCardProps{
    service: serviceDef;
}

const ServiceCard = ({service}: ServiceCardProps) => {
  return (
    <Card className="rounded-sm">
        <CardHeader>
            <div className="flex justify-between">
            <p>SVC-0{service.id}</p>
            {service.insurance ? <p className="bg-[#FDE047] p-2 rounded-2xl">INSURANCE OK</p> : <p></p>}
            </div>
            <CardTitle>
                {service.title}
            </CardTitle>
            <CardContent>
              <p className="border-b py-2 pb-4">{service.text}</p>  
              <p className="text-[#A3A19B] pt-4">BEST FOR</p>
              <p className="pb-4">{service.bestFor}</p>
              <p>Price: Free Quote</p>
            </CardContent>
        </CardHeader>
        
    </Card>
  )
}

export default ServiceCard

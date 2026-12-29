import React from 'react'
import ServiceCard from './ServiceCard'
import { services } from '@/data/services'

const ServiceList = () => {
    return (
        <div className="bg-[#F4F2EC]">
            <div className="mx-32">
                <p className="flex pt-10 gap-2">< span className="text-[#FDE047]">--</span> Services</p>
                <h2 className="font-[700] text-[64px]">SIX WAYS WE KEEP YOU ON THE ROAD</h2>
                <p className="text-[#A3A19B] pb-15">Every job starts with a free quote. No published prices,
                    no surprises: Jeremy tells you the cost before he starts.</p>
                <ul className="grid grid-cols-3 gap-3 auto-rows-fr ">
                    {services.map((s) => (
                        <li key={s.id} className="mx-auto w-[384px]">
                            <ServiceCard service={s} />
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}

export default ServiceList

"use client"
import { Input } from '@base-ui/react/input'
import React from 'react'
import { Textarea } from '../ui/textarea'
import { Button } from '@base-ui/react/button'
import Link from 'next/link'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select'
import { ToggleGroup, ToggleGroupItem } from '../ui/toggle-group'
import { Checkbox } from '../ui/checkbox'

const ContactForm = () => {
    return (
        <div>
            <form className="rounded-xl shadow-lg border border-slate-500 p-4 w-100 mx-auto bg-white " >
                <div className="flex flex-col gap-3 ">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <p>Name*</p>
                            <Input
                                required
                                placeholder="Maria Lopez"
                                className=" border border-[#DEDAD0] bg-slate-50 rounded-md p-2"
                            />
                        </div>
                        <div>
                            <p>Phone*</p>
                            <Input
                                required
                                placeholder="(209)555-0142"
                                className="  border border-[#DEDAD0] bg-slate-50 rounded-md p-2"
                            />
                        </div>
                        <div>
                            <p>Email</p>
                            <Input
                                required
                                placeholder="you@example.com"
                                className="  border border-[#DEDAD0] bg-slate-50 rounded-md p-2"
                            />
                        </div>
                        <div>
                            <p>Vehicle*</p>
                            <Input
                                required
                                placeholder="2019 Ford F-150"
                                className=" border border-[#DEDAD0] bg-slate-50 rounded-md p-2"
                            />
                        </div>

                        <div className="col-span-2 ">
                            <p>Service</p>
                            <Select>
                                <SelectTrigger className="border border-[#DEDAD0] bg-slate-50 rounded-md p-2 w-full">
                                    <SelectValue placeholder="Chip & Crack Repair" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Chip & Crack Repair">Chip & Crack Repair</SelectItem>
                                    <SelectItem value="Windshield Replacement">Windshield Replacement</SelectItem>
                                    <SelectItem value="Side & Rear Glass">Side & Rear Glass</SelectItem>
                                     <SelectItem value="Farm & Heavy Equipment">Farm & Heavy Equipment</SelectItem>
                                      <SelectItem value="Fleet Service">Fleet Service</SelectItem>
                                       <SelectItem value="Custom-Cut Glass">Custom-Cut Glass</SelectItem>
                                </SelectContent>
                            </Select>
                            {/* <Input
                                required
                                placeholder="Chip & Crack Repair"
                                className=" border border-[#DEDAD0] bg-slate-50 rounded-md p-2 w-full "
                            /> */}
                        </div>
                    </div>

                    <ToggleGroup  className="flex gap-2">
                       <ToggleGroupItem 
                       value="yes"
                       className="border-2 rounded-2xl border-[#0B0B0B] data-[pressed]:bg-[#0B0B0B]"></ToggleGroupItem>
                       <p>Yes</p>
                       <ToggleGroupItem 
                       value="no"
                       className="border-2 rounded-2xl border-[#0B0B0B] data-[pressed]:bg-[#0B0B0B]"></ToggleGroupItem>
                       <p>No</p>
                       <ToggleGroupItem 
                       value="not sure"
                       className="border-2 rounded-2xl border-[#0B0B0B] data-[pressed]:bg-[#0B0B0B]"></ToggleGroupItem>
                       <p>Not Sure</p>
                        
                       
                    </ToggleGroup>

                    <p>Message</p>
                    <Textarea
                        id="message"
                        aria-invalid={false}
                        required
                        placeholder="Where is the damage? Where should we meet you? "
                        className=" border border-[#DEDAD0] bg-slate-50 rounded-md p-2 h-25 flex flex-wrap"
                    />


                    <div>

                        <Button className="w-fit mx-auto bg-[#FDE047] rounded-xl p-2 px-4 "  >Send Request</Button>
                        <p className="text-[#A3A19B]">Prefer Email?<Link href="/contact" className="p-2 underline text-[#0B0B0B] ">Send an email</Link> </p>
                    </div>

                </div>


            </form>
        </div>
    )
}

export default ContactForm

import { Button } from "../ui/button"
import Image from "next/image"

const contactInfo = () => {
    return (
        <div className=" bg-[#0B0B0B] rounded-lg h-fit w-fit p-8">
            <div className=" p-4 my-auto mx-auto">
                <p className="text-[#A3A19B] text-[20px] m-4.5">FASTEST: CALL OR TEXT</p>
                <p className="text-[#FDE047] font-[800] italic text-[64px]">(209)662-0840</p>
                <div className="flex gap-4">
                    <Button className="bg-[#FDE047] text-[#0B0B0B] px-6 rounded-xl hover:border-white hover:text-white">Call</Button>
                    <Button className="border border-white">Text Us</Button>
                </div>

                <p className="text-[#A3A19B] text-[20px] m-4.5">SERVICE AREA</p>
                <p className="text-white text-[20px] m-4.5">Ripon, CA 95366 & the Central Valley.</p>
                <p className="text-white text-[20px] m-4.5">Mobile: we come to your home or job site.</p>

                <p className="text-[#A3A19B] text-[20px] m-4.5">Hours</p>

                <div className="flex justify-between border-b border-[#A3A19B]">
                    <p className="text-white">Mon-Fri</p>
                    <p className="text-[#FDE047]">8 AM-5 PM</p>
                </div>
                <div className="flex justify-between border-b border-[#A3A19B]">
                    <p className="text-white">Saturday</p>
                    <p className="text-[#A3A19B]">Closed</p>
                </div>
                <div className="flex justify-between border-b border-[#A3A19B]">
                    <p className="text-white">Sunday</p>
                    <p className="text-[#A3A19B]">Closed</p>
                </div>
                <div className="flex gap-4 pt-4">
                    <Image
                        src={"/facebook_icon.png"}
                        alt="facebook logo"
                        width={512}
                        height={512}
                        className="h-12 w-12"
                    ></Image>
                    <Image
                        src={"/linkedin_icon.png"}
                        alt="linkedin logo"
                        width={512}
                        height={512}
                        className="h-12 w-12"
                    ></Image>
                    <p className="text-[#A3A19B] my-auto">Facebook · LinkedIn </p>
                </div>

            </div>

        </div>
    )
}

export default contactInfo

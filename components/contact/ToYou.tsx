import Image from "next/image"

const ToYou = () => {
    return (
        <div className="grid grid-cols-2 p-[128]">
            <Image
                src={"/carHero.jpg"}
                alt="windshield picture"
                width={720}
                height={440}
                className="h-fit w-fill"
            ></Image>
            <div className="flex flex-col bg-[#0B0B0B]">
                <div className="my-auto mx-auto">
                <p className="text-[#FDE047]">-- SERVICE AREA</p>
                <p className="text-white font-[800] italic text-[64px]">WE COME <span className="text-[#FDE047]">TO YOU.</span></p>
            <p className="text-[#A3A19B]">Based in Ripon, CA 95366, serving the Central Valley. Home, job site, field, or yard.</p>
            </div>
            </div>
        </div>
    )
}

export default ToYou

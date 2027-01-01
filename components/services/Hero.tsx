import Image from "next/image"

const Hero = () => {
    return (
        <div className="bg-[#0B0B0B]">
            <div className="grid grid-cols-1 md:grid-cols-2  h-fit pb-8">
                <div className=" p-4 my-auto mx-auto">
                    <p className="text-[#FDE047]">-- INFO CENTER</p>

                    <div className="flex flex-col  text-[64px] md:text-[144px] font-bold">
                        <h1 className="text-white leading-[0.85]">AUTO GLASS IS</h1>
                        <h1 className="text-[#FDE047] leading-[0.85]">WHAT WE DO BEST.</h1>
                    </div>

                    <p className="text-white text-[20px] m-4.5">J.B. Autoglass specializes in glass replacement for passenger cars,
                        farm equipment and heavy diesel trucks, including fleet service.
                        Beyond windshields, we custom-cut glass for anything from classic cars to Cat loaders.</p>
                    <p className="text-[#A3A19B] text-[20px] m-4.5">We welcome insurance claims,
                        and in most cases we can repair a windshield chip at no cost to you.
                        Experienced, pain-free auto glass: that's J.B.</p>
                </div>
                <Image
                    src={"/Container.png"}
                    alt="JB AutoGlass Logo"
                    width={480}
                    height={480}
                    className="mx-auto my-auto w-[330px] md:w-[480px]"
                ></Image>
            </div>
        </div>
    )
}

export default Hero

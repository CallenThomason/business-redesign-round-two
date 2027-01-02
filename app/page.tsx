import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Home() {
  return (
    <main>
      <div className="bg-black relative h-170 w-full overflow-hidden">
        <Image src={"/car3.png"} alt={'Background Image'} fill priority className="object-cover object-center opacity-40" />
                
          <div className="relative z-10">
            <p className="text-yellow-300 ml-15 mb-4 text-sm pt-50">RIPON, CA · MOBILE AUTO GLASS · SINCE 2006</p>
            <h1 className="text-white font-bold italic text-7xl ml-15 mb-4">QUALITY AUTO GLASS</h1>
            <h1 className="text-yellow-300 font-bold italic text-7xl ml-15 mb-4">WITHOUT THE HIGH</h1>
            <h1 className="text-yellow-300 font-bold italic text-7xl ml-15 mb-4">PRICE</h1>
            <p className="text-stone-400 ml-15 pb-3">Windshield replacement and chip repair for cars, trucks, farm and fleet. We come to you.</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 ml-15 mt-5">
            <Button className="rounded-xl pt-4 pb-4 pl-7 pr-7 bg-yellow-300 mt-5 text-black font-bold">Free Quote Today</Button>
            <Button className="rounded-xl pt-4 pb-4 pl-7 pr-7 bg-black mt-5 text-white border-2 border-white font-bold">Call (209) 662-0840</Button>
            <div className="flex items-center gap-2 ml-3">
              <Image src={"/stars.png"} alt="5 Stars" height={25} width={150} className="ml-3" />
              <p className="text-white whitespace-nowrap">5.0  ·  30 reviews</p>
            </div>
            
          </div>
                
      </div>

      <div className="bg-yellow-300">
        <p className="text-center font-bold pb-5 pt-3">FREE QUOTES  /  INSURANCE CLAIMS WELCOME  /  WE COME TO YOU  /  FARM  /  FLEET  /  CLASSICS  /  CUSTOM-CUT GLASS  /  SINCE 2006 </p>
      </div>

      <div className="bg-stone-100">
        <div className="pt-30 ml-35">
          <p className="text-stone-500">WHY JB AUTO GLASS</p>
          <h1 className="text-black font-bold text-4xl">GLASS DONE RIGHT, WHEREVER YOU'RE PARKED.</h1>
        </div>

        <div className="grid grid-cols-4 items-start max-w-6xl gap-5 mx-auto mt-20">
          <div>
            <p className="text-stone-500">01</p>
            <p className="text-black text-2xl font-bold">Expert Technicians</p>
            <p className="text-stone-500">20+ years doing nothing but glass. Jeremy has run JB since 2006.</p>
          </div>

          <div>
            <p className="text-stone-500">02</p>
            <p className="text-black text-2xl font-bold">Reliable Service</p>
            <p className="text-stone-500">Next-day, often same-day, at your home or job site.</p>
          </div>

          <div>
            <p className="text-stone-500">03</p>
            <p className="text-black text-2xl font-bold">Quality Materials</p>
            <p className="text-stone-500">We check your VIN so the glass fits right the first time.</p>
          </div>

          <div>
            <p className="text-stone-500">04</p>
            <p className="text-black text-2xl font-bold">Satisfaction Guarantee</p>
            <p className="text-stone-500">If it isn't right, we make it right. No runaround.</p>
          </div>

        </div>

        <div className="ml-35 mt-20 flex justify-between items-center">
          <div>
            <p className="text-stone-500 font-bold">Services</p>
            <h1 className="text-black text-5xl font-bold mt-3">WHAT WE FIX</h1>
          </div>

          <div>
            <p className="font-bold mr-30 underline decoration-yellow-300 decoration-3">See all services</p>
          </div>
        </div>

        <div className="flex justify-center items-center gap-10 mt-15 pb-25">
          <div>
            <Image src={"/JeremyWorking.png"} alt="Jeremy Working" height={150} width={150} className="w-130 h-100" />
            <p className="mt-5">SVC-01  ·  REPLACEMENT</p>
            <p className="font-bold text-black text-3xl">Windshield Replacement</p>
            <p className="text-stone-500">Professional care with quality you can trust.</p>
          </div>

          <div>
            <Image src={"/repair.png"} alt="Repair" height={150} width={150} className="w-130 h-100" />
            <p className="mt-5">SVC-02 · REPAIR</p>
            <p className="font-bold text-black text-3xl">Windshield Repair</p>
            <p className="text-stone-500">Repair minor chips and cracks before they spread.</p>
          </div>
        </div>

        <div className="bg-black">
          <div className="pt-15 ml-35">
            <p className="text-yellow-300">WHO WE WORK ON</p>
            <p className="text-white font-bold text-7xl mt-7">FROM CLASSIC CARS TO CAT</p>
            <p className="text-white font-bold text-7xl">LOADERS AND EVERYTHING IN</p>
            <p className="text-white font-bold text-7xl">BETWEEN.</p>
          </div>

          <div className="flex flex-wrap justify-start items-center gap-3 mt-10 px-4 ml-35 pb-20">
            <p className="border-1 border-stone-500 w-fit text-white rounded-xl pt-1 pb-1 pl-5 pr-5">PASSENGER CARS</p>
            <p className="border-1 border-stone-500 w-fit text-white rounded-xl pt-1 pb-1 pl-5 pr-5">DIESEL TRUCKS</p>
            <p className="border-1 border-stone-500 w-fit text-white rounded-xl pt-1 pb-1 pl-5 pr-5">FARM EQUIPMENT</p>
            <p className="border-1 border-stone-500 w-fit text-white rounded-xl pt-1 pb-1 pl-5 pr-5">FLEET</p>
            <p className="border-1 border-stone-500 w-fit text-white rounded-xl pt-1 pb-1 pl-5 pr-5">CLASSIC CARS</p>
          </div>
        </div>

        <div className="bg-stone-100 pt-25 flex flex-col items-center justify-center">
          <Image src={"/stars.png"} alt="5 Stars" height={25} width={150} className="" />
          <p className="font-bold text-4xl ml-60 mr-60 mt-5">“He was the only one to double check my VIN to ensure he had the right glass for my car. He showed up on time and got the work done quickly and correctly.”</p>
          <p className="text-stone-500 mt-6">MANDY S. · RIPON</p>
          <p className="font-bold underline decoration-yellow-300 decoration-3 mt-10 pb-25">See all services</p>
        </div>

        <div className="bg-black flex justify-between items-center pb-15">
          <div className="ml-35">
            <p className="font-bold text-yellow-300 pb-5 pt-20">FREE QUOTE</p>
            <h1 className="font-bold text-5xl italic text-white">READY TO GET BACK</h1>
            <h1 className="font-bold text-yellow-300 text-5xl italic mb-5">ON THE ROAD?</h1>
            <p className="text-stone-500">Let an experienced technician take care of your auto glass needs.</p>
            <Button className="rounded-xl pt-4 pb-4 pl-7 pr-7 bg-yellow-300 mt-5 text-black font-bold"> Free Quote Today </Button>
          </div>

          <div className="mr-35 pt-25">
            <p className="text-stone-500 flex justify-end">Or call Jeremy now</p>
            <p className="font-bold text-yellow-300 text-6xl">(209) 662-0840</p>
            <p className="text-stone-500 flex justify-end">Mon – Fri 8 AM – 5 PM</p>
        </div>
      </div>

      </div>
    </main>
  );
}

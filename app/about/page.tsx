import { Button } from '@/components/ui/button'
import Image from 'next/image'

const AboutPage = () => {
  return (
   <main>
      <div className="bg-black relative h-100 w-full overflow-hidden">

        <Image src={"/car3.png"} alt={'Background Image'} fill priority className="object-cover object-center opacity-40" />
        
        <div className="relative z-10">
          <p className="text-yellow-300 ml-15 mb-4 text-sm pt-50">FAMILY-RUN · RIPON, CA</p>
          <h1 className="text-white font-bold italic text-7xl ml-15 mb-4">About Us</h1>
          <p className="text-stone-400 ml-15 pb-15">Local, mobile and honest. Auto glass in the Central Valley since 2006.</p>
        </div>
        
      </div>

      <div className="text-stone-100 flex flex-row items-center justify-between gap-8 px-15 py-15">
        <div>
          <p className="text-stone-500 ml-15 mt-15">OUR MISSION</p>
          <h2 className="text-stone-800 text-3xl font-bold ml-15">OUR MISSION</h2>
          <p className="ml-15 text-stone-500 mr-20 mb-6">JB Auto Glass aims to bring the most affordable, highest-quality auto glass to the Central Valley. Even when times are tough, we keep our prices fair while giving every customer the experience they deserve.</p>
          <p className="ml-15 text-stone-800 font-bold italic text-3xl pb-5">FAIR PRICES, EVEN WHEN TIMES ARE TOUGH.</p>
        </div>

        <div>
           <Image src={"/jeremy.png"} alt="JB Auto Glass" height={250} width={250} className="w-130 h-90 mr-20" />
        </div>

      </div>

      <div className="bg-black flex flex-row items-center px-15 py-15 pl-30">
          <div className="shrink-0">
            <Image src={"/JeremyHeadShot.png"} alt="JB Auto Glass" height={480} width={600} className="w-120 h-150" />
          </div>

          <div className="ml-25">
            <p className="text-yellow-300 pb-5">FOUNDER • SINCE 2006</p>
            <p className="text-stone-500 pb-5">MEET THE FOUNDER</p>
            <p className="text-white text-7xl bold">JEREMY</p>
            <p className="text-yellow-300 text-7xl bold pb-5">BLANCARTE</p>
            <p className="text-stone-500 mr-35 mb-5">Where do you think the JB in JB Auto Glass comes from? Jeremy Blancarte, of course. He started JB Auto Glass in 2006 and has worked in the auto glass industry for well over 20 years. He's active in his community, spending weekends at trap shoots and helping out at his local VFW.</p>

            <div className="grid grid-cols-4 gap-6">
              <p className="text-white text-xl bold">20+ yrs in auto glass</p>
              <p className="text-white text-xl bold">Founded 2006</p>
              <p className="text-white text-xl bold">VFW volunteer</p>
              <p className="text-white text-xl bold">Trap shooter</p>
            </div>
          </div>
      </div>

      <div className="bg-stone-100 flex justify-between items-center">
        <div className="ml-25">
          <p className="text-stone-500 pt-15 pb-5">The Crew</p>
          <p className="text-black font-bold text-3xl">Jeremy & Kelly. Two techs, one standard.</p>
          <p className="text-stone-500 pt-2 pb-15">Customers mention them both by name.</p>
        </div>

        <div>
          <p className="font-bold mr-30 underline decoration-yellow-300 decoration-3">Read their reviews</p>
        </div>
      </div>

      <div className="bg-black flex justify-between items-center pb-15">
        <div className="ml-30">
          <p className="font-bold text-yellow-300 pb-5 pt-20">FREE QUOTE</p>
          <h1 className="font-bold text-5xl italic text-white">SCHEDULE YOUR</h1>
          <h1 className="font-bold text-yellow-300 text-5xl italic mb-5">FREE QUOTE!</h1>
          <p className="text-stone-500">Let an experienced technician take care of your auto glass needs.</p>
          <Button className="rounded-xl pt-4 pb-4 pl-7 pr-7 bg-yellow-300 mt-5 text-black font-bold"> Schedule Free Quote </Button>
        </div>

        <div className="mr-30 pt-25">
          <p className="text-stone-500 flex justify-end">Or call Jeremy now</p>
          <p className="font-bold text-yellow-300 text-6xl">(209) 662-0840</p>
          <p className="text-stone-500 flex justify-end">Mon – Fri 8 AM – 5 PM</p>
        </div>
      </div>
    </main>
  )
}

export default AboutPage
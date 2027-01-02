import Image from "next/image";

const Footer = () => {
    
  return (
    <footer className="flex flex-col bg-black  text-stone-400 pt-10 pb-10">
        <div className="order-1 grid lg:grid-cols-4 grid-cols-1 justify-items-center lg:justify-items-start lg:text-left gap-8 px-6 lg:px-15 mb-10">
            <div className="">
                <Image src={"/JBLogo.png"} alt="JB Auto Glass" height={250} width={250}  />
                <p className="hidden lg:block mt-7 mr-5">Mobile windshield replacement and chip repair for Ripon and the Central Valley since 2006.</p>
            </div>

            <div className="ml-15">
                <p className="hidden lg:block mb-3">CALL</p>
                <p className="text-yellow-300 text-5xl font-bold italic whitespace-nowrap">209 662-0840</p>
                <p className="hidden lg:block mt-1">Free quotes. Insurance welcome</p>
            </div>

            <div className="lg:ml-15">
                <p className="hidden lg:block mb-3">AREA & HOURS</p>
                <div className="flex flex-wrap justify-center gap-x-2 lg:block">
                    <p>Ripon, CA 95366</p>
                    <span className="lg:hidden">•</span>
                    <p>We come to you</p>
                </div> 

                <div className="flex flex-wrap justify-center gap-x-2 lg:block">
                    <p>Mon - Fri 8 AM - 5 PM</p>
                    <span className="lg:hidden">•</span>
                    <p>Sat - Sun closed</p>
                </div>
            </div>

            <div className="lg:text-stone-400 text-stone-200">
                <p className="hidden lg:block mb-3">PAGES</p>
                <nav className="list-none flex lg:flex-col flex-row lg:gap-0 gap-3">
                    <li className="mb-2 lg:text-sm text-xl"><a href="#">Home</a></li>
                    <li className="mb-2 lg:text-sm text-xl"><a href="#">Services</a></li>
                    <li className="mb-2 lg:text-sm text-xl"><a href="#">About</a></li>
                    <li className="mb-2 lg:text-sm text-xl"><a href="#">Reviews</a></li>
                    <li className="mb-2 lg:text-sm text-xl"><a href="#">Contact</a></li>
                </nav>
                </div>
            </div>

            <hr className="order-3 lg:order-2 border-stone-500 mb-5 mx-6 lg:mx-15"></hr>

            <div className="mb-10 contents lg:flex lg:order-3 lg:justify-between lg:items-center lg:px-15">
                <p className="order-4 lg:order-1 text-center lg:text-left px-6 lg:px-0">© 2026 JB Auto Glass. All rights reserved.</p>
                <div className="order-2 lg:order-2 flex items-center justify-center gap-4 lg:gap-2 mb-7 lg:mb-0">
                  <p className="hidden lg:block">Follow</p>
                  <Image src={"/fb2.png"} alt="Facebook" height={25} width={25} className="lg:w-[25px] lg:h-[25px] w-12 h-12 rounded-xl"/>
                  <Image src={"/linkdin.png"} alt="Linkdin" height={25} width={25} className="lg:w-[25px] lg:h-[25px] w-12 h-12 rounded-sm"/>
                </div>
              </div>
              
          </footer>

  )
}

export default Footer


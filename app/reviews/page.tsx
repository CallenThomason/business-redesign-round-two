import ReviewList from "@/components/reviews/ReviewList"
import Image from "next/image"

const ReviewPage
  = () => {
    return (
      <main className="bg-[#F4F2EC]">
        <div className="grid grid-cols-2 h-175">
          <div className=" p-4 my-auto mx-auto">
            <p className="text-[#FDE047]">-- <span className="text-[#0B0B0B]">INFO CENTER</span></p>

            <div className="flex flex-col  text-[144px] font-bold">
              <h1 className="text-[#0B0B0B] leading-[0.85]">WHAT OUR CUSTOMERS</h1>
              <h1 className="text-[#0B0B0B] leading-[0.85 bg-[#FDE047] w-fit px-4">ARE SAYING </h1>
            </div>


            <p className="text-[#A3A19B] text-[20px] m-4.5">See what customers of JB Auto Glass have to say about our service.</p>
          </div>
          <div className="grid grid-cols-2 items-end gap-4 ">
            <p className="text-end text-[144px] font-bold text-[#0B0B0B] ">5.0</p>
           <div className="my-20">
            <Image
              src={"/stars.png"}
              alt="JB AutoGlass Logo"
              width={2172}
              height={724}
              className="w-50"
            ></Image>
            <p>30 reviews · Birdeye / Yelp</p>
          </div>
          </div>

        </div>
        
        <ReviewList />
      </main>
    )
  }

export default ReviewPage


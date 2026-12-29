import { guarantees } from "@/data/choose"
import ChooseCard from "./ChooseCard"


const Choose = () => {
    return (
        <div className="bg-[#F4F2EC]">
        <div className="grid grid-cols-2  mx-[40]">
            <div>
                <p className="flex pt-10 gap-2">< span className="text-[#FDE047]">--</span> WHY CHOOSE US</p>
                <h2 className="font-[700] text-[64px]">WHY CHOOSE JB?</h2>
                <p className="text-[#A3A19B] pb-15">JB offers only the best in experienced
                    technicians, quality materials, reliable service and fair pricing. JB will do whatever
                    it takes to make sure every customer leaves satisfied.</p>
            </div>
            <div>
                {guarantees.map((guarantee, index) => (
                    <ChooseCard key={index} guarantee={guarantee} />
                ))}
            </div>
        </div>
        </div>
    )
}

export default Choose

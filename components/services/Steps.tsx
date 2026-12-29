import { steps } from "@/data/steps"
import StepCard from "./StepCard"


const Steps = () => {
    return (
        <div  className=" bg-[#0B0B0B]" >
         <div className="mx-[40]">
                <p className="flex pt-10 gap-2 text-[#FDE047]">-- HOW IT WORKS</p>
                <h2 className="font-[700] text-[64px] text-white">FOUR STEPS. USUALLY ONE DAY.</h2>
              
            
        <div className=" grid grid-cols-4 bg-[#0B0B0B] ">
            {steps.map((step, index) => (
                <StepCard key={index} step={step} /> 
            ))}
        </div>
            </div>
        </div>
    )
}

export default Steps

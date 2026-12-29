import { StepsDef } from "@/types/serviceType"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

interface StepCardProp{
    step: StepsDef; 
}

const StepCard = ({step}: StepCardProp) => {
  return (
   <Card className="bg-[#0B0B0B]">
    <CardHeader className="text-[#FDE047] text-[64px] font-[700]">
        <div className="border-b-2 border-b-[#FDE047]">
        {step.id}
        </div>
        <CardTitle className="text-white">
            {step.title}
        </CardTitle>
    </CardHeader>
    <CardContent className="text-[#A3A19B]">
        {step.text}
    </CardContent>
   </Card>
  )
}

export default StepCard

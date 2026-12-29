import ChipRepair from "@/components/services/ChipRepair"
import Choose from "@/components/services/Choose"
import Hero from "@/components/services/Hero"
import ServiceList from "@/components/services/ServiceList"
import Steps from "@/components/services/Steps"


const ServicesPage = () => {
  return (
  <main>
    <Hero></Hero>
    <ServiceList></ServiceList>
    <ChipRepair></ChipRepair>
    <Choose/>
    <Steps /> 
  </main>
  )
}

export default ServicesPage

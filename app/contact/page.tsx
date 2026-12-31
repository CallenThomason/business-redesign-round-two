import ContactForm from '@/components/contact/ContactForm'
import ContactInfo from '@/components/contact/contactInfo'
import ToYou from '@/components/contact/ToYou'
import React from 'react'

const ContactPage = () => {
  return (
    <main>
      <div className=" bg-[#0B0B0B] h-fit py-20">
        <div className=" p-4 my-auto mx-[40px]">
          <p className="text-[#FDE047]">-- GET IN TOUCH</p>

          <div className="flex flex-col  text-[144px] font-bold">
            <h1 className="text-white leading-[0.85]">HAVE QUESTIONS</h1>
            <h1 className="text-[#FDE047] leading-[0.85]">OR NEED A QUOTE</h1>
          </div>

          <p className="text-white text-[20px] m-4.5">Send a message and we'd be happy to help.</p>

        </div>

      </div>
      <div className="grid grid-cols-2 p-12 bg-[#F4F2EC]">
      <ContactForm /> 
      <ContactInfo />
      </div>
      <div className=" bg-[#F4F2EC]">
      <ToYou /> 
      </div>
    </main>
  )
}

export default ContactPage

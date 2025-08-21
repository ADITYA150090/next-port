'use  client'
import Navbar from '@/components/navbar/Navbar'
import React from 'react'
import {TextScroll} from '@/components/ui/text-scroll'
import FlipLink from '@/components/ui/text-effect-flipper'
import MaskedDiv from "@/components/ui/masked-div"




const page = () => {
  return (
    <div>
 

    <div className='h-screen'>
    <Navbar />
    <div
  id="box"
  className="mt-20 flex max-w-screen max-h-7/12 items-center justify-between rounded-2xl border border-white p-10"
>
  {/* Left: Image inside MaskedDiv */}
  <MaskedDiv maskType="type-1" size={0.25} className="my-2">
    <img
      src="https://avatars.githubusercontent.com/u/97104159?v=4"
      alt="Profile"
      className="cursor-pointer transition-all duration-300 hover:scale-105"
    />
  </MaskedDiv>

  {/* Right: Heading + Paragraph */}
  <div className="ml-5 flex-1">
    <h1 className="text-4xl font-bold text-white mb-4">
    I'm your Full Stack Developer👋
    </h1>
    <p className="text-2xl text-gray-100 leading-relaxed">
    From designing beautiful interfaces to making sure everything runs smoothly behind the scenes, I've got you covered. Let's turn your ideas into interactive wonders that make waves online. With me by your side, your website will be more than just pixels"
    </p>
    {/* Social Links */}
  <div className="flex gap-6 mt-5">
    <a
      href="https://github.com/ADITYA150090"
      target="_blank"
      rel="noopener noreferrer"
      className="text-gray-300 transition-colors duration-300 hover:text-white"
    >
      <i className="fa-brands fa-github fa-2x"></i>
    </a>

    <a
      href="https://www.linkedin.com/in/aditya-dhawle-3932a124b/"
      target="_blank"
      rel="noopener noreferrer"
      className="text-gray-300 transition-colors duration-300 hover:text-[#0A66C2]"
    >
      <i className="fa-brands fa-linkedin fa-2x"></i>
    </a>

    <a
      href="https://twitter.com/your-username"
      target="_blank"
      rel="noopener noreferrer"
      className="text-gray-300 transition-colors duration-300 hover:text-[#1DA1F2]"
    >
      <i className="fa-brands fa-x-twitter fa-2x"></i>
    </a>

    <a
      href="https://www.youtube.com/@aadityadeveloper"
      target="_blank"
      rel="noopener noreferrer"
      className="text-gray-300 transition-colors duration-300 hover:text-[#FF0000]"
    >
      <i className="fa-brands fa-youtube fa-2x"></i>
    </a>
  </div>
  </div>
</div>

      <div className='mt-15'>
      <TextScroll
      className="font-display text-center text-4xl  font-semibold tracking-tighter  text-black dark:text-white md:text-8xl md:leading-[8rem]"
      text="| FIGMA | VScode | MONGODB | NEXT | REACT | NEXT "
      default_velocity={1}
    />
      </div>
    </div>
   
    </div>
  )
}

export default page

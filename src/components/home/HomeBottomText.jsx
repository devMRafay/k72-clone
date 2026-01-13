import React from 'react'
import { Link } from 'react-router-dom'

const HomeBottomText = () => {
  return (
    <div className='flex items-center justify-center flex-col gap-4 font-[font2] '>
        {/* absolute w-64 right-2 lg:bottom-32 bottom-20 font-[font2] text-[12px] lg:text-sm  leading-relaxed */}
        <div className='w-full flex justify-end'>
        <p className='w-64 lg:w-[20vw] font-[font1] text-xs lg:text-sm leading-tight  lg:leading-relaxed '>
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;K72 is an agency that builds brands from every angle. Today, tomorrow and years from now. We think the best sparks fly when comfort zones get left behind and friction infuses our strategies, brands and communications with real feeling. We’re transparent, honest and say what we mean, and when we believe in something, we’re all in.</p>
</div>
      <div className='flex gap-4'> 

      
        <div className='hover:border-[#D3FD50] hover:text-[#D3FD50] md:h-20 lg:h-26 md:pt-4 flex items-center  px-4 border-3 border-white rounded-full uppercase cursor-pointer'>
            <Link className='text-[8vw] lg:text-[7vw]  ' to='/projects'>Projects</Link>
        </div>
        <div className='hover:border-[#D3FD50] hover:text-[#D3FD50] md:h-20 lg:h-26 md:pt-4  flex items-center  px-4 border-3 border-white rounded-full uppercase cursor-pointer'>
            <Link className='text-[8vw] lg:text-[7vw]  ' to='/agency'>Agency</Link>
        </div>
      </div>
       
    </div>
  )
}

export default HomeBottomText

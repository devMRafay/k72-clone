import React from 'react'

const Contact = () => {
  return (
    <div className='bg-black text-white px-4 py-2 flex flex-col justify-between w-full h-[60vh]'>
        <div className='flex flex-col lg:flex-row  justify-between items-start lg:items-center gap-14 lg:gap-0'>
            <div className='flex gap-2'>
                <div className='cursor-pointer transition-all border-3 border-white h-[50px] md:h-[70px] rounded-full px-5 hover:text-[#D3FD50] hover:border-[#D3FD50]'>
                    <h1 className='text-4xl md:text-7xl font-[font2] pt-1'>FB</h1>
                </div>
                <div className='cursor-pointer transition-all border-3 border-white h-[50px] md:h-[70px] rounded-full px-5 hover:text-[#D3FD50] hover:border-[#D3FD50]'>
                    <h1 className='text-4xl md:text-7xl font-[font2] pt-1'>IG</h1>
                </div>
                <div className='cursor-pointer transition-all border-3 border-white h-[50px] md:h-[70px] rounded-full px-5 hover:text-[#D3FD50] hover:border-[#D3FD50]'>
                    <h1 className='text-4xl md:text-7xl font-[font2] pt-1'>IN</h1>
                </div>
                <div className='cursor-pointer transition-all border-3 border-white h-[50px] md:h-[70px] rounded-full px-5 hover:text-[#D3FD50] hover:border-[#D3FD50]'>
                    <h1 className='text-4xl md:text-7xl font-[font2] pt-1'>BE</h1>
                </div>
            </div>
            <div className='cursor-pointer transition-all border-3 border-white h-[65px] lg:h-[70px] rounded-full px-5 hover:text-[#D3FD50] hover:border-[#D3FD50]'>
                <h2 className='text-6xl lg:text-7xl font-[font2] pt-2 lg:pt-1 uppercase'>Contact</h2>
            </div>
        </div>
        <div className='flex flex-col lg:flex-row justify-between items-center '>
            <div className='font-[font2] uppercase text-lg'>
                montreal_
            </div>
            <div className='w-full flex flex-col lg:flex-row gap-0 justify-start lg:justify-center lg:gap-10 font-[font2]'>
                <h4 className='cursor-pointer transition-all uppercase text-sm hover:text-[#D3FD50]'>Privacy Policy</h4>
                <h4 className='cursor-pointer transition-all uppercase text-sm hover:text-[#D3FD50]'>Privacy Notice</h4>
                <h4 className='cursor-pointer transition-all uppercase text-sm hover:text-[#D3FD50]'>Ethics Report</h4>
                <h4 className='cursor-pointer transition-all uppercase text-sm hover:text-[#D3FD50]'>Consent Choice</h4>
            </div>
            <div className='font-[font2] '>
                <h4 className='whitespace-nowrap cursor-pointer transition-all uppercase text-lg hover:text-[#D3FD50]'>Back To Top</h4>
            </div>
        </div>
    </div>
  )
}

export default Contact

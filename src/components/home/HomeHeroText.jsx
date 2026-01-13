import React from 'react'
import Video from './Video'

const HomeHeroText = () => {
  return (
      <div className='text-center font-[font1] mb-10 grow-0 md:grow-1  pt-3 '>
        <div className='text-[12vw]  md:text-[9.5vw]   justify-center flex items-center uppercase leading-[11vw] md:leading-[8.5vw]'>
            The spark for
        </div>
        <div className=' text-[12vw] md:text-[9.5vw]  justify-center flex items-start uppercase  leading-[11vw] md:leading-[8.5vw]'>
            all
            <div className='lg:h-[7vw] h-[8.5vw] w-[20vw]  lg:w-[16vw] rounded-full  overflow-hidden '>
                <Video />
            </div>
            things
        </div>
        <div className='text-[12vw] md:text-[9.5vw]  justify-center flex items-center uppercase leading-[11vw] md:leading-[8.5vw]'>
            creative
        </div>
    </div>
  )
}

export default HomeHeroText

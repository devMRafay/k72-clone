import React from 'react'
import Video from '../components/home/Video'
import HomeHeroText from '../components/home/HomeHeroText'
import HomeBottomText from '../components/home/HomeBottomText'

const Home = () => {
  return (
    <div className='text-white min-h-screen relative overflow-hidden'> 
      <div className='h-full w-full fixed '>
        <Video/>
      </div>
      
      <div className='min-h-screen w-full relative flex flex-col justify-end overflow-hidden' >
        <HomeHeroText />
        <HomeBottomText />
      </div>
    </div>
  )
}

export default Home

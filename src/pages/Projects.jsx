import React from 'react'
import getAhead from '../assets/projectsImages/getAhead_01.png'
import Pharmacy from '../assets/projectsImages/everyonesPharmacy_02.jpg'
import wideScape from '../assets/projectsImages/widescape_03.jpg'
import oka from '../assets/projectsImages/oka_04.jpg'
import optoReseau from '../assets/projectsImages/optoReseau_05.jpg'
import coupFumant from '../assets/projectsImages/coupFumant_06.jpg'
import shelton from '../assets/projectsImages/shelton_07.jpg'
import best from '../assets/projectsImages/best_08.jpg'
import ProjectCards from '../components/projects/ProjectCards'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import Contact from '../components/contact/Contact'

const Projects = () => {


  const imageData = [
    {
      title1: `get ahead`,
      title2: `everyone's pharmacy`,
      image1: getAhead,
      image2: Pharmacy,
    },
    {
      title1: `widescape`,
      title2: `oka`,
      image1: wideScape,
      image2: oka,
    },
    {
      title1: `opto reseau`,
      title2: `coup fumant`,
      image1: optoReseau,
      image2: coupFumant,
    },
    {
      title1: `shelton`,
      title2: `best`,
      image1: shelton,
      image2: best
    }
  ]

  gsap.registerPlugin(ScrollTrigger);

  // useGSAP(()=>{
  //   gsap.from('.hero',{
  //     height: '100px',
  //     stagger:{
  //       amount:0.4,
  //     },
  //     scrollTrigger:{
  //       trigger:'.prnt',
  //       // markers:true,
  //       start:'top 100%',
  //       end: 'top -150%',
  //       scrub: true,
  //     }
    
  //   })
  // })

useGSAP(() => {
  gsap.fromTo(
    '.hero',
    {
      height: 40,

      stagger:{
        amount:0.2
      },
    },
    {
      height: 500,
      // ease: 'none',
      stagger:{
        amount:0.2
      },
      scrollTrigger: {
        trigger: '.prnt',
        start: 'top 100%',
        end: 'top -300%',
        scrub: true,
      }
    }
  );
});


  return (
    // p-4  mb-[100vh] 
    <div className='overflow-x-hidden'>
      <div className='px-3 pt-2 pb-0'>

      
      <div className=' pt-[45vh]'>
        <h2 className='relative text-[6vw] md:text-[8vw] lg:text-[12vw] uppercase font-[font2]'>Project<span className='absolute top-2  md:top-5 lg:top-12 text-xl md:text-3xl lg:text-6xl'>{imageData.length*2}</span></h2>
      </div>
      <div className='-mt-[2vw] md:-mt-[3vw] lg:-mt-[4.5vw] prnt'>
        {
          imageData.map((elem, idx) => {
            return <div key={idx} className='hero w-full flex flex-col md:flex-row gap-3 mb-3'>
              <ProjectCards imgData={elem} />
            </div>
          })
        }
      </div>
     </div>
      <Contact />


    </div>
  )
}

export default Projects

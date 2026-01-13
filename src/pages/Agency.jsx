
import { useGSAP } from '@gsap/react'
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import React, { useRef } from 'react'
import Contact from '../components/contact/Contact';

const Agency = () => {

  const imageArray = [
    'https://k72.ca/uploads/teamMembers/Carl_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/Olivier_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/Lawrence_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/HugoJoseph_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/ChantalG_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/MyleneS_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/SophieA_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/Claire_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/Michele_480X640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/MEL_480X640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/CAMILLE_480X640_2-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/MAXIME_480X640_2-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/MEGGIE_480X640_2-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/joel_480X640_3-480x640.jpg',
  ]

  gsap.registerPlugin(ScrollTrigger)

  const imageDivRef = useRef(null);
  const imageRef = useRef(null);


  useGSAP(() => {
    gsap.to(imageDivRef.current, {
      scrollTrigger: {
        trigger: imageDivRef.current,
        // markers: true,
        // start: 'top 28%',
        // end: 'top -220%',
        start:'top 28%', 
        end: ()=> window.innerWidth < 768 ? 'top -100%' : 'top -220%', 
        pin: true,
        pinSpacing: true,
        pinReparent: true,
        pinType: 'transform',
        scrub: 1, //smooth scrubbing with 1s easing
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (elem) => {
          let imageIndex;
          if (elem.progress < 1) {
            imageIndex = Math.floor(elem.progress * imageArray.length)
          } else {
            imageIndex = imageArray.length - 1;
          }
          imageRef.current.src = imageArray[imageIndex];

        }
      }



    })
  })

  return (
    <div className='parent overflow-x-hidden'>

      <div className='section1 py-1'>
        <div ref={imageDivRef} className='overflow-hidden absolute top-[-8%!important] lg:top-[-16%!important] left-[20vw] lg:left-[30vw] h:[30vw] lg:h-[20vw] w-[25vw] lg:w-[15vw]  rounded-3xl '>
          <img ref={imageRef} className='h-full w-full object-cover' src="https://k72.ca/images/teamMembers/Carl_480x640.jpg?w=480&h=640&fit=crop&s=f0a84706bc91a6f505e8ad35f520f0b7" alt="" />
        </div>
        <div className='font-[font2] py-1 relative '>
          <div className=' mt-[30vh] lg:mt-[55vh] mb-[14vh] lg:mb-none'> {/* mt-[55vh] */}
            <h1 className='text-[18vw] lg:text-[20vw] text-center uppercase leading-[18vw]'>
              SEVEN7Y<br />
              TWO
            </h1>
          </div>
          <div className='pl-[30%] md:pl-[40%] mt-10 '>
            <p className='text-2xl md:text-4xl leading-6 md:leading-none'>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; We’re inquisitive and open-minded, and we make sure creativity crowds out ego from every corner. A brand is a living thing, with values, a personality and a story. If we ignore that, we can achieve short-term success, but not influence that goes the distance. We bring that perspective to every brand story we help tell.</p>
          </div>
        </div>

          <div className='font-[font2] w-full px-[10vw] py-[16vw]'>
          <div className='flex items-start gap-[23vw] mb-[10vw]'>
            <h1 className='text-xl '>Expertise</h1>
            <h1 className='text-xl '>Strategy <br />Advertisement <br />Branding <br />Design <br />Content</h1>
          </div>
          <div className='flex flex-col md:flex-row items-start md:justify-between gap-[40px] md:gap-none'>
            <h1 className='text-xl w-[full] md:w-[32%]'>Our projects are born in humility, grow in curiosity and live thanks to creativity in all its forms.

            </h1>
            <h1 className='text-xl w-[full] md:w-[33%]'>Our creative process thrives in an environment where talent is encouraged to explode. Where we feel free to be the best version of ourselves.

            </h1>
            <h1 className='text-xl w-[full] md:w-[25%]'>Our culture is openness to others. Period. The entire crew participates in building an agency we are proud of.

            </h1>
          </div>
        </div>
 

      </div>

       <Contact /> 
    </div>
  )
}

export default Agency

     
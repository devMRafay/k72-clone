import React, { useContext, useEffect, useRef, useState } from 'react'
import { NavbarContext } from '../../context/NavContext';
import { useLocation } from 'react-router-dom';

const Navbar = () => {

    const currentPath = useLocation().pathname;
    const navGreenRef = useRef(null);
    const [colorChng, setColorChng] = useState('#ffffffbf')
    const [svgColor, setSvgColor]= useState('white')
    console.log(colorChng)

    const [navOpen, setNavOpen] = useContext(NavbarContext);

     const checkPath = ( ) => {
        if(currentPath !== '/'){
            setSvgColor('black')
        }else{
            setSvgColor('white')
        }
    }

    useEffect(()=>{
        checkPath()
    },[currentPath])
   
    

    console.log(currentPath)

    return (

        <div className='flex justify-between items-start fixed top-0 right-0  w-full z-4 '>
            <div className='p-2.5'>
                <div className='w-25.5 lg:w-29 '>
                    <svg className='w-full' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 103 44">
                        <path fill={svgColor} fill-rule="evenodd" d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 L58.6849955,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 L18.4688864,25.3437696 Z"></path>
                    </svg>
                </div>
            </div>

            <div className='bg-black  w-40 lg:w-[15.5vw] h-[42px] lg:h-12  relative hover:cursor-pointer '
                onMouseEnter={() => {
                    navGreenRef.current.style.height = '100%'
                    setColorChng('black');

                }}
                onMouseLeave={() => {
                    navGreenRef.current.style.height = '0%'
                    setColorChng('#ffffffbf')
                }}
                onClick={()=>{
                    // console.log(setNavOpen(true));
                    setNavOpen(true);
                }}
            >

                <div ref={navGreenRef} className='bg-[#D3FD50] transition-all absolute top-0 w-full h-0'>
                </div>

                <div  className='relative h-full lg:px-8 px-7 flex flex-col justify-center items-end lg:gap-1 gap-[3px]'>
                    <div style={{backgroundColor: colorChng}}  className='lg:w-12 w-12 h-0.5'></div>
                    <div style={{backgroundColor: colorChng}}   className='lg:w-6 w-6 h-0.5 '> </div>
                </div>


                {/* <div className='w-full h-full flex items-center justify-end px-5'>

                    <div className='relative w-16 h-10'>
                        <svg className='w-full' viewBox="0 0 24 24" fill="none"
                            xmlns="http://www.w3.org/2000/svg">
                            <path d="M4 6H30" stroke={strokeChng} stroke-width="1" stroke-linecap="round" />
                            <path d="M12 8H30" stroke={strokeChng} stroke-width="1" stroke-linecap="round" />
                        </svg>
                    </div>
                </div> */}


            </div>
        </div>
    )
}

export default Navbar

import React from 'react'

const ProjectCards = ({ imgData }) => {

    const { image1, image2, title1, title2 } = imgData;

    return (
        <>

            <div className='relative group w-full md:w-1/2 h-full overflow-hidden transition-all rounded-none hover:rounded-[40px]  '>
                <img className='w-full h-full object-cover ' src={image1} alt="img" />
                <div className='opacity-0 group-hover:opacity-100 absolute top-0 left-0 flex justify-center items-center h-full w-full bg-black/15  trasition-all'>
                    <h2 className='uppercase font-[font1] text-5xl px-8 pt-2 border-4 border-white text-white rounded-full'>{title1}</h2>
                </div>
            </div>
            <div className='relative group w-full md:w-1/2 h-full overflow-hidden transition-all rounded-none hover:rounded-[40px] '>
                <img className='w-full h-full object-cover ' src={image2} alt="img" />
                <div className='opacity-0 group-hover:opacity-100 absolute top-0 left-0 flex justify-center items-center h-full w-full bg-black/15  trasition-all'>
                    <h2 className='uppercase font-[font1] text-5xl px-8 pt-2 border-4 border-white text-white rounded-full'>{title2}</h2>
                </div>
            </div>
        </>
    )
}

export default ProjectCards

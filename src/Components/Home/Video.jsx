import React from 'react'
import VideoBgImg from '../../../public/Images/posts1.jpg'
import PlayBtnImg from '../../../public/Icons/play-button.png'
const Video = () => {
  return (
    <>
      <section>
        <div className='md:max-w-7xl mx-auto px-6 py-12 md:py-24'>
            <div className='relative'>
                <img src={VideoBgImg} alt="Video Background" className='h-full w-full object-cover' />
                <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full h-32 w-32 md:h-56 md:w-56 cursor-pointer bg-[#D8FF36] flex items-center justify-center'><button className='rounded-full flex flex-col md:gap-4 items-center justify-center border h-18 w-18 md:h-36 md:w-36 cursor-pointer'><img src={PlayBtnImg} alt="Play Button" className='h-6 w-6 md:h-12 md:w-12 object-cover' /> <span>Play Video</span> </button></div>
            </div>

            <div className='mt-8 grid md:grid-cols-3 gap-6 text-center'>
                <div className='flex flex-col'>
                    <span className='text-[6.5rem] fashion-font leading-19'>23</span>
                    <span className='text-3xl'>Team Members</span>
                </div>
                <div className='flex flex-col'>
                    <span className='text-[6.5rem] fashion-font leading-19'>99<sup>+</sup></span>
                    <span className='text-3xl'>Projects</span>
                </div>
                <div className='flex flex-col'>
                    <span className='text-[6.5rem] fashion-font leading-19'>12<sup>M</sup></span>
                    <span className='text-3xl'>Lines of Code</span>
                </div>
            </div>
        </div>
      </section>
    </>
  )
}

export default Video

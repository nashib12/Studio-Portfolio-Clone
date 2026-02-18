import React from 'react'

const Subscribe = () => {
  return (
    <>
      <div className='flex items-center flex-col md:flex-row gap-6 justify-between border-b-4 border-b-gray-600 py-8'>
        <div className='flex flex-col'>
            <span className='text-gray-600 uppercase text-2xl font-semibold'>Sign up to get the latest news</span>
            <h2 className='text-white text-3xl md:text-[4.5rem]'>Subscribe Newsletter</h2>
        </div>
        <div className='flex items-center justify-between border border-white/30 rounded-full px-4 w-76 h-18 md:w-120 md:h-26'>
            <input type="text" placeholder='Enter Your Email' className='px-2 py-1 text-white border-0 text-2xl focus:outline-none' />
            <button className='relative bg-[#D8FF36] rounded-full text-center cursor-pointer w-40 h-10 md:h-18 overflow-hidden group'>
                <span className='absolute inset-0 bg-white scale-y-0 group-hover:scale-y-100 origin-top rounded-full transition-transform duration-300 ease-in-out' /> 
                <span className='md:text-2xl font-semibold relative z-10'>Subscribe</span>
            </button>
        </div>
      </div>
    </>
  )
}

export default Subscribe

import React from 'react'
import AddImg from '../../../public/Icons/add.png'

const About = () => {
    
  return (
    <>
      <section id='about' className='md:max-w-7xl mx-auto px-6 pt-12 pb-12 md:pb-24 md:px-24'>
        <div className='md:grid grid-cols-3 gap-8'>
            <div className='col-span-2'>
                <div className='flex flex-col gap-2'>
                    <span className='uppercase text-2xl font-semibold'>Welcome to onovo</span>
                    <h2 className='text-3xl md:text-6xl md:leading-16 font-semibold mb-3'>A Design Agency Delivering Success By Winning Hearts</h2>
                    <div className='grid md:grid-cols-2 gap-8'>
                        <div className='flex flex-col gap-2'>
                            <h2 className="text-3xl font-semibold">Our Mission</h2>
                            <p className="text-lg">From the moment our company was founded we have helped our clients find exceptional <strong>solutions for their businesses </strong> memorable brands and digital products. Our expertise grows with each year, and our accumulated experience.</p>
                        </div>
                        <div className='flex flex-col gap-2'>
                            <h2 className="text-3xl font-semibold">Our Goal</h2>
                            <p className="text-lg">Our goal is to deliver amazing experiences that make people talk, and build strategic value for brands, tech, entertainment.</p>
                            <div className='flex items-center justify-center gap-2 cursor-pointer relative bg-black rounded-full transition-colors duration-300 ease-out w-54 h-14 overflow-hidden group mb-6'>
                                <span className='absolute inset-0 rounded-full scale-y-0 group-hover:scale-y-100 group-hover:scale-100 origin-top bg-[#d8ff36] transition-transform duration-300 ease-out' />
                                <button className='flex items-center justify-center rounded-full h-6 w-6 cursor-pointer bg-[#D8FF36] group-hover:bg-black transition-all duration-300 ease-out group-hover:scale-105 z-10'><img src={AddImg} alt="Add Button" className='h-4 w-4 group-hover:scale-105 group-hover:invert' /></button>
                                <span className=' text-white group-hover:text-black z-10 text-2xl className=" text-xl"'>More About Us</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
          <div className='flex items-center justify-center mt-4'>
            <div className='w-60 h-60 border rounded-full flex items-center justify-center'>
              <div className='w-52 h-52 rounded-full flex flex-col items-center justify-center border p-6 text-center'>
                <p className='text-6xl font-semibold'>14</p>
                <p className='text-2xl'>Years of Expertise in Digital Solutions.</p>
            </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default About

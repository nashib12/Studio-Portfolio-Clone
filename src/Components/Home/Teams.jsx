import React from 'react'
import FacebookImg from '../../../public/Icons/facebook-app-symbol.png'
import LinkdeinImg from '../../../public/Icons/linkedin.png'
import TeamImg1 from '../../../public/Images/Teams/team1.png'
import TeamImg2 from '../../../public/Images/Teams/team2.png'
import TeamImg3 from '../../../public/Images/Teams/team3.png'
import TeamImg4 from '../../../public/Images/Teams/team4.png'

const Teams = () => {
    const teamList = [
        {id : 1, img : TeamImg1, fName : "Thomas Jackki", designation : "UI & UX Designer" },
        {id : 2, img : TeamImg2, fName : "Melanie Robinson", designation : "SEO & Marketing" },
        {id : 3, img : TeamImg3, fName : "Steven Morrison", designation : "Full-Stack Developer" },
        {id : 4, img : TeamImg4, fName : "Charlotte Jhonson", designation : "SEO & Copywriter" },
    ];
  return (
    <>
        <section id='teams'>
            <div className='md:max-w-8xl mx-auto px-6 py-12 md:px-24 md:py-24 text-center'>
                <span className='uppecase text-2xl font-semibold'>Expert Team Member</span>
                <div className='md:max-w-4xl mx-auto'>
                    <h2 className='text-3xl md:text-[5.2rem] font-semibold md:leading-18 mt-2 mb-6'>We do Awesome Services for our Clients.</h2>
                </div>
                <div className='grid md:grid-cols-4 gap-6 text-start'>
                    {teamList.map(item => (

                    <div key={item.id} className='relative border transition-colors duration-300 cursor-pointer group overflow-hidden h-160 w-full mt-8'>
                        <span className="absolute rounded-full inset-0 bg-[#D8FF36]  scale-0 group-hover:scale-150 origin-center transition-transform duration-300 ease-out" />
                        <div className='flex flex-col gap-4 px-4 py-6 z-10'>
                            <div className='relative transition-all duration-300 overflow-hidden group z-10'>
                                <span className='absolute inset-0 border-b scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ease-in-out' />
                                <h2 className='text-3xl md:text-4xl font-semibold'>{item.fName}</h2>
                            </div>
                            <p className='text-2xl z-10'>{item.designation}</p>
                            <div className='flex gap-2 z-10'>
                                <button className='flex items-center justify-center h-18 w-18 rounded-full bg-white transition cursor-pointer duration-500 ease-out hover:invert border group-hover:border-[#D8FF36]'><img src={FacebookImg} alt="Facebook img" className='h-6 w-6' /></button>
                                <button className='flex items-center justify-center h-18 w-18 rounded-full bg-white transition cursor-pointer duration-500 ease-out hover:invert border group-hover:border-[#D8FF36]'><img src={LinkdeinImg} alt="Linkdein img" className='h-6 w-6' /></button>
                            </div>
                            <img src={item.img} alt="Team Image" className='absolute bottom-0 left-1/2 -translate-x-1/2 h-110 w-auto group-hover:scale-105 object-cover transition-transform duration-300 ease-out grayscale group-hover:grayscale-0' />
                        </div>
                    </div>
                    ))}
                </div>
            </div>
        </section> 
    </>
  )
}

export default Teams

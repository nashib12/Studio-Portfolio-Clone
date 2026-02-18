import React from 'react'
import ClientImg1 from '../../../public/Images/Clients/brand1.png'
import ClientImg2 from '../../../public/Images/Clients/brand2.png'
import ClientImg3 from '../../../public/Images/Clients/brand3.png'
import ClientImg4 from '../../../public/Images/Clients/brand4.png'
import ClientImg5 from '../../../public/Images/Clients/brand5.png'
import ClientImg6 from '../../../public/Images/Clients/brand6.png'
import ClientImg7 from '../../../public/Images/Clients/brand7.png'

const Clients = () => {
    const clientList = [
        {id : 1, img : ClientImg1, alt : "Client Image"},
        {id : 2, img : ClientImg2, alt : "Client Image"},
        {id : 3, img : ClientImg3, alt : "Client Image"},
        {id : 4, img : ClientImg4, alt : "Client Image"},
        {id : 5, img : ClientImg5, alt : "Client Image"},
        {id : 6, img : ClientImg6, alt : "Client Image"},
        {id : 7, img : ClientImg7, alt : "Client Image"},
        {id : 8, img : ClientImg2, alt : "Client Image"},
    ];
  return (
    <>
      <section id='clients'>
        <div className='md:max-w-7xl mx-auto px-6 md:px-12 pb-12 md:pb-24'>
            <div className='flex flex-col gap-2'>
                <span className='uppercase text-2xl font-semibold'>Fantastic and Premium Clients</span>
                <h2 className='text-4xl md:text-[5rem] md:leading-18'>We Have Had the Pleasure of Working with Some Clients</h2>
                <div className='grid grid-cols-2 md:grid-cols-4 gap-4 mt-6'>
                    {clientList.map(item => (
                        <div key={item.id} className='relative flex items-center justify-center border h-28 w-40 md:h-48 md:w-64 transition-transform bg-white duration-300 overflow-hidden cursor-pointer group'>
                        <span className='absolute inset-0 scale-0 group-hover:scale-100 bg-[#D8FF36] transition-transform duration-300 ease-in-out' />
                        <img src={item.img} alt={item.alt} className='w-14 h-14 md:w-28 md:h-28 object-contain shrink-0 z-10'  />
                    </div>
                    ))}
                </div>
            </div>
        </div>
      </section>
    </>
  )
}

export default Clients

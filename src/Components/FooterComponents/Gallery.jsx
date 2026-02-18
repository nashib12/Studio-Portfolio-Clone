import React from "react";
import GalleryImg1 from '../../../public/Images/Gallery/posts1.jpg'
import GalleryImg2 from '../../../public/Images/Gallery/post2.jpg'
import GalleryImg3 from '../../../public/Images/Gallery/post3.jpg'
import GalleryImg4 from '../../../public/Images/Gallery/post4.jpg'
import GalleryImg5 from '../../../public/Images/Gallery/post5.jpg'
import GalleryImg6 from '../../../public/Images/Gallery/post6.jpg'

const Gallery = () => {
  return (
    <>
      <div className="md:grid grid-cols-3 gap-8 py-6 md:py-12 border-b-4 border-b-gray-500">
        <div className="mb-6 flex flex-col gap-6">
          <h2 className="text-2xl md:text-4xl text-white">Information</h2>
          <p className="text-gray-500 text-xl md:text-xl">
            From the moment our company was founded, we have helped our clients
            find exceptional solutions <strong>for their businesses</strong> .
          </p>
        </div>
        <div className="mb-6 flex flex-col gap-2">
          <h2 className="text-2xl md:text-4xl text-white">Get in Touch </h2>
          <p className="text-gray-500 text-xl md:text-xl">
            Baird House, 15-17 St Cross St London EC1N 8UW
          </p>
          <p className="text-gray-500 text-xl md:text-xl">+ 1 (020) 430 2973</p>
          <p className="text-gray-500 text-xl md:text-xl">username@domain.com</p>
        </div>
        <div className="md:grid grid-cols-3 gap-2">
                <img src={GalleryImg1} alt="Gallery Image" className="mb-2 md:mb-0 rounded-md h-full md:h-22 w-auto md:w-36 object-contain shrink-0" />
                <img src={GalleryImg2} alt="Gallery Image" className="mb-2 md:mb-0 rounded-md h-full md:h-22 w-auto md:w-36 object-contain shrink-0" />
                <img src={GalleryImg3} alt="Gallery Image" className="mb-2 md:mb-0 rounded-md h-full md:h-22 w-auto md:w-36 object-contain shrink-0" />
                <img src={GalleryImg4} alt="Gallery Image" className="mb-2 md:mb-0 rounded-md h-full md:h-22 w-auto md:w-36 object-contain shrink-0" />
                <img src={GalleryImg5} alt="Gallery Image" className="mb-2 md:mb-0 rounded-md h-full md:h-22 w-auto md:w-36 object-contain shrink-0" />
                <img src={GalleryImg6} alt="Gallery Image" className="mb-2 md:mb-0 rounded-md h-full md:h-22 w-auto md:w-36 object-contain shrink-0" />
        </div>
      </div>
    </>
  );
};

export default Gallery;

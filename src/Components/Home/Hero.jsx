import React from "react";
import VideoBg from "../../../public/Videos/stvideo.mp4";
import CircleImg from "../../../public/Icons/recycle.png";
import AudioImg from '../../../public/Icons/audio-waves.png'

const Hero = () => {
  return (
    <>
      <section id="home">
        <div className="relative">
          <video
            src={VideoBg}
            className="h-screen w-full md:h-auto md:w-screen object-cover md:aspect-video"
            autoPlay
            muted
            loop
          />
          <div className="absolute inset-0 bg-black/30 w-screen h-auto" />
          <div className="absolute md:max-w-3xl px-6 md:px-24 top-1/2 -translate-y-1/2 md:top-4/12 md:-translate-y-3/12 md:left-10">
            <h1 className="text-7xl md:text-[8.2rem] text-white font-bold md:leading-28">
              We Make Everything
            </h1>
            <img
              src={CircleImg}
              alt="Circle"
              className="fixed bottom-8 right-6 md:right-10 md:bottom-14 h-12 w-12 md:h-16 md:w-16 object-contain shrink-0 animate-spin invert"
            />
          
          </div>
          <div className="absolute top-7/12 pl-6 pr-12 pt-4 md:top-7/12 md:-translate-y-4/12 md:left-8/12 md:-translate-x-6/12 ">
              <p className="text-2xl md:text-6xl text-white md:leading-18">
              Creative studio at the intersection of art, design and technology.
            </p>
          </div>
          <img src={AudioImg} alt="Audio Image" className="h-16 w-22 cursor-pointer object-contain shrink-0 animate-pulse invert absolute bottom-8 right-8 md:bottom-12 md:right-12" />
        </div>
      </section>
    </>
  );
};

export default Hero;

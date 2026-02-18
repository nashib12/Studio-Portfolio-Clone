import React from "react";
import BgImage from "../../../public/Images/cta-bg-1.jpg";
import LogoImg from '../../../public/Images/Logo/logo.png'
import FacebookImg from '../../../public/Icons/facebook-app-symbol.png'
import ContactBtn from "../ContactBtn";
import InstagraImg from '../../../public/Icons/instagram.png'
import LinkedinImg from '../../../public/Icons/linkedin.png'
import TwitterImg from '../../../public/Icons/twitter.png'

const Contact = () => {
  return (
    <>
      <section id="contact">
        <div className="relative">
          <img
            src={BgImage}
            alt="Backgroun Image"
            className="md:w-screen w-full h-screen md:h-auto object-cover"
          />
          <div className="absolute inset-0 md:w-screen w-full h-screen md:h-auto bg-black/20" />
          <div className="absolute inset-0 w-screen h-auto">
            <div className="md:max-w-7xl mx-auto px-6 py-12 md:px-24 md:py-24">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <div className="flex flex-col justify-center gap-2 text-white">
                    <span className="uppercase text-2xl font-semibold">get In Touch</span>
                    <h2 className="text-3xl md:text-[6.5rem] md:leading-20  mb-6">
                      Send Us Your Bright Ideas
                    </h2>
                    <div className="relative transition-all duration-300 ease-out group cursor-pointer">
                      <span className="absolute inset-0 border-b border-b-[#D8FF36] origin-left scale-x-0 group-hover:scale-x-74 transition-transform duration-300 ease-out " />
                      <p className="text-3xl md:text-[3.5rem] text-[#D8FF36]">
                        infoname@domain.com
                      </p>
                    </div>
                      <span className="text-xl md:text-3xl mt-3">
                        36 East 8th Street, New York, NY 10003, United States.
                      </span>
                  </div>
                </div>
                <div className="md:relative">
                    <img src={LogoImg} alt="Logo Bg" className="hidden md:block w-full h-140 object-contain shrink-0 -mt-20" />
                    <div className="md:absolute md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 w-full">
                        <div className="grid md:grid-cols-2 gap-4">
                            <ContactBtn img={FacebookImg} text={"Facebook"} />
                            <ContactBtn img={InstagraImg} text={"Instagram"} />
                            <ContactBtn img={LinkedinImg} text={"Linkedin"} />
                            <ContactBtn img={TwitterImg} text={"Twitter"} />
                        </div>
                    </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
};

export default Contact;

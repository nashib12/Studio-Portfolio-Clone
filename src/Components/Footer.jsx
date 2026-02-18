import React from "react";
import Subscribe from "./FooterComponents/Subscribe";
import Gallery from "./FooterComponents/Gallery";
import FacebookImg from "../../public/Icons/facebook-app-symbol.png";
import InstagramImg from "../../public/Icons/instagram.png";
import BehanceImg from "../../public/Icons/behance.png";

const Footer = () => {
  const btnList = [
    { id: 1, img: FacebookImg, alt: "Facebook" },
    { id: 2, img: InstagramImg, alt: "Instagram" },
    { id: 3, img: BehanceImg, alt: "Behnace" },
  ];
  return (
    <>
      <footer className="bg-black">
        <div className="md:max-w-7xl mx-auto px-6 py-12 md:px-12">
          <Subscribe />
          <Gallery />
          <div className="pt-6 flex flex-col md:flex-row gap-6 items-center justify-between text-white">
            <p className="text-2xl">
              &copy; {new Date().getFullYear()} All rights reserved. Crafted at
              -{" "}
              <a
                href="https://sait.com.np/"
                target="blank"
                className="cursor-pointer"
              >
                S.A I.T Solutions, Nepal
              </a>{" "}
            </p>
            <div className="flex justify-between w-full md:w-auto gap-4">
              {btnList.map((item) => (
                <button
                  key={item.id}
                  className="relative rounded-full border border-white/50 flex items-center justify-center w-18 h-18 hover:border-[#D8FF36] overflow-hidden cursor-pointer group "
                >
                  <span className="absolute inset-0 rounded-full scale-0 group-hover:scale-86 origin-center bg-[#D8FF36] transition-transform duration-300 ease-out " />
                  <img
                    src={item.img}
                    alt={item.alt}
                    className="w-8 h-8 object-contain shrink-0 z-10 invert"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;

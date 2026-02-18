import React, { useState } from "react";
import ServiceImg1 from "../../../public/Icons/serv-icon1.png";
import ServiceImg2 from "../../../public/Icons/serv-icon2.png";
import ServiceImg3 from "../../../public/Icons/serv-icon3.png";

const HeroFooter = () => {
  const [background, setBackground] = useState(null);

  const itemList = [
    {
      id: 1,
      img: ServiceImg1,
      title: "Creation",
      description:
        "Developing websites is about so much more than marketing. It’s also about aesthetics.",
    },
    {
      id: 2,
      img: ServiceImg2,
      title: "Websites",
      description:
        "Developing websites is about so much more than marketing. It’s also about aesthetics.",
    },
    {
      id: 3,
      img: ServiceImg3,
      title: "Studio",
      description:
        "Developing websites is about so much more than marketing. It’s also about aesthetics.",
    },
  ];

  const showAnimation = (id) => {
    setBackground((prev) => (prev === id ? null : id));
  };

  return (
    <>
      <div className="md:max-w-7xl mx-auto px-6 py-12 md:px-0 md:py-24">
        <div className="flex flex-col items-center justify-center md:grid grid-cols-3 gap-4 md:gap-8">
          {itemList.map((item) => {
            const isShown = background === item.id;
            return (
              <div
                onClick={() => showAnimation(item.id)}
                key={item.id}
                className={`relative flex flex-col items-center justify-center gap-4 text-center rounded-full p-8 md:p-10 h-80 w-80 md:h-98 md:w-98 transition-colors duration-500 group ${isShown ? "bg-[#D8FF36] md:bg-white" : "bg-white"}`}
              >
                <span className="absolute rounded-full inset-0 bg-[#D8FF36]  scale-0 group-hover:scale-100 origin-center transition-transform duration-500 ease-out"></span>
                <img
                  src={item.img}
                  alt="Service Image"
                  className="h-16 w-16 object-contain shrink-0 cursor-pointer z-10"
                />
                <h2 className="text-3xl md:text-6xl font-bold cursor-pointer z-10">
                  {item.title}
                </h2>
                <p className="text-xl  md:text-2xl leading-9 z-10">
                  {item.description}
                </p>
                <span className="hidden md:block bg-[#d8ff36]  scale-0 group-hover:scale-100 origin-center transition-transform duration-700 ease-out rounded-full h-8 w-8 absolute bottom-10 -right-4" />
                <span className="hidden md:block bg-[#d8ff36]  scale-0 group-hover:scale-100 origin-center transition-transform duration-700 ease-out rounded-full h-12 w-12 absolute bottom-0 right-14 -z-10" />
                <span className="hidden md:block bg-[#d8ff36]  scale-0 group-hover:scale-100 origin-center transition-transform duration-700 ease-out rounded-full h-16 w-16 absolute -bottom-14 -right-6" />
                <span className={`md:hidden origin-center transition-transform duration-700 ease-in-out ${isShown ? "bg-[#d8ff36]" : "bg-white"}  rounded-full h-8 w-8 absolute bottom-10 -right-4`} />
                <span className={`md:hidden origin-center transition-transform duration-700 ease-in-out ${isShown ? "bg-[#d8ff36]" : "bg-white"}  rounded-full h-12 w-12 absolute bottom-0 right-14 -z-10`} />
                <span className={`md:hidden origin-center transition-transform duration-700 ease-in-out ${isShown ? "bg-[#d8ff36]" : "bg-white"}  rounded-full h-16 w-16 absolute -bottom-14 -right-6`} />
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default HeroFooter;

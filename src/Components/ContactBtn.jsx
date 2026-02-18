import React from "react";

const ContactBtn = ({img, text}) => {
  return (
    <div>
      <button className="bg-white rounded-full relative transition-all duration-300 overflow-hidden w-full md:w-64 h-18 flex items-center justify-center gap-10 md:gap-8 cursor-pointer group">
        <span className="absolute inset-0 bg-black scale-y-0 group-hover:scale-y-100 rounded-full transition-transform duration-300 ease-out origin-top " />
        <img
          src={img}
          alt="Facebook Img"
          className="h-8 w-8 md:h-6 md:w-6 object-contain shrink-0 group-hover:invert z-10"
        />
        <span className="text-3xl md:text-2xl group-hover:text-white z-10 md:font-bold">{text}</span>
      </button>
    </div>
  );
};

export default ContactBtn;

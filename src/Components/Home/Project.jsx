import React, { useState } from "react";
import ProjectImg1 from "../../../public/Images/Projects/project1.jpg";
import ProjectImg2 from "../../../public/Images/Projects/project2.jpg";
import ProjectImg3 from "../../../public/Images/Projects/project3.jpg";
import ProjectImg4 from "../../../public/Images/Projects/project4.jpg";
import ProjectImg5 from "../../../public/Images/Projects/project5.jpg";
import ProjectImg6 from "../../../public/Images/Projects/project6.jpg";
import AddImg from '../../../public/Icons/add.png';

const Project = () => {
  const projectList = [
    { id: 1, tag: "Branding", title: "Museums Art Design", img: ProjectImg1 },
    {
      id: 2,
      tag: "Marketing",
      title: "Market Economy Graphics",
      img: ProjectImg2,
    },
    {
      id: 3,
      tag: "Website Development",
      title: "Hotel Management",
      img: ProjectImg3,
    },
    {
      id: 4,
      tag: "Website Development",
      title: "Travel And Tourism",
      img: ProjectImg4,
    },
    {
      id: 5,
      tag: "Website Design",
      title: "Portfolio Websites",
      img: ProjectImg5,
    },
    {
      id: 6,
      tag: "UI/UX Design",
      title: "Mobile App Desiging",
      img: ProjectImg6,
    },
  ];

  const [projectImage, setProjectImage] = useState(ProjectImg1);

  const setImage = (id) => {
    const imageId = projectList.find((item) => item.id === id)?.img;
    setProjectImage(imageId);
  };
  return (
    <>
      <section id="projects">
        <div className="md:mx-w-7xl mx-auto px-6 py-12 md:px-24 md:py-24 border-b">
        <span className="uppercase text-2xl font-semibold">Featured Projects</span>
        <h2 className="text-3xl md:text-7xl mb-4 md:mb-8">Studio Showcase</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <ul>
            {projectList.map((item) => (
              <li key={item.id} className="border-b">
                <div className="flex items-center justify-between px-4 py-6">
                  <span className="uppercase cursor-pointer text-lg md:text-2xl font-semibold">
                    {item.tag}
                  </span>
                  <div className="relative transition-all duration-300 group">
                    <span className="absolute inset-0 scale-x-0 group-hover:scale-x-100 duration-300 transition-transform border-b-2 origin-left border-b-black" />
                    <button
                      className="text-3xl md:text-5xl opacity-50 hover:opacity-100 cursor-pointer"
                      onMouseEnter={() => setImage(item.id)}
                    >
                      {item.title}
                    </button>
                  </div>
                </div>
              </li>
            ))}
            <li className="mt-6">
              <div className="flex items-center justify-center gap-2 cursor-pointer relative bg-black rounded-full transition-colors duration-300 ease-out w-54 h-14 overflow-hidden group mb-6">
                <span className="absolute inset-0 rounded-full scale-y-0 group-hover:scale-y-100 group-hover:scale-100 origin-top bg-[#d8ff36] transition-transform duration-300 ease-out" />
                <button className="flex items-center justify-center rounded-full h-6 w-6 cursor-pointer bg-[#D8FF36] group-hover:bg-black transition-all duration-300 ease-out group-hover:scale-105 z-10">
                  <img
                    src={AddImg}
                    alt="Add Button"
                    className="h-4 w-4 group-hover:scale-105 group-hover:invert"
                  />
                </button>
                <span className=' text-white group-hover:text-black z-10 text-2xl md:text-xl'>
                  All Projects
                </span>
              </div>
            </li>
          </ul>
          <div>
            <div className="flex items-center justify-center md:relative ">
              <span className="bg-[#D8FF36] rounded-full h-120 w-120 hidden md:block" />
              <img
                src={projectImage}
                alt="Project Image"
                className="rounded-lg md:absolute md:top-2/6 md:left-3/6 md:-translate-y-2/6 md:-translate-x-2/6 h-60 md:h-86 w-full md:w-130 md:-rotate-18 object-cover"
              />
            </div>
          </div>
        </div>
      </div>
      </section>
    </>
  );
};

export default Project;

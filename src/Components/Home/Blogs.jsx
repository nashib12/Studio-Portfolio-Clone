import React from "react";
import BlogImg1 from "../../../public/Images/Blogs/post1.jpg";
import BlogImg2 from "../../../public/Images/Blogs/post2.jpg";
import BlogImg3 from "../../../public/Images/Blogs/post3.jpg";
import AddImg from '../../../public/Icons/add.png';

const Blogs = () => {
  const date = new Date();

  const blogList = [
    {
      id: 1,
      img: BlogImg1,
      tag: "Branding",
      title: "Usability Secrets to Create Interfaces",
      content:
        "Ambleton: Behind the Branding of High Calgary’s Community Most innovative and successful builders and real estate…",
    },
    {
      id: 2,
      img: BlogImg2,
      tag: "Design",
      title: "The Main Thing For The Web Designer",
      content:
        "Ambleton: Behind the Branding of High Calgary’s Community Most innovative and successful builders and real estate…",
    },
    {
      id: 3,
      img: BlogImg3,
      tag: "News",
      title: "How to Do Your First Business Project",
      content:
        "Ambleton: Behind the Branding of High Calgary’s Community Most innovative and successful builders and real estate…",
    },
  ];

  return (
    <>
      <section id="blogs">
        <div className="md:max-w-7xl mx-auto px-6 py-12 md:px-12 md:py-24">
          <div className="flex flex-col gap-2 items-center justify-center">
            <div className="md:max-w-4xl mx-auto text-center mb-8">
              <span className="uppercase font-semibold text-2xl">
                News & Blogs
              </span>
              <h2 className="text-4xl md:text-[5rem] md:leading-18">
                Insights, Thoughts, Industry, Trends, Marketing Tips
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {blogList.map((items) => (
                <div key={items.id} className="flex flex-col gap-6">
                  <img
                    src={items.img}
                    alt="Blog Post 1"
                    className="h-60 w-auto object-cover rounded-md"
                  />
                  <div className="flex items-center gap-6">
                    <button className="text-center px-2 w-48 h-10 bg-[#D8FF36] rounded-full">
                      <span className="text-xl font-semibold">
                        {date.toLocaleString("default", { month: "long" })}{" "}
                        {date.getDate()}, {date.getFullYear()}
                      </span>
                    </button>
                    <span className="text-xl font-semibold">{items.tag}</span>
                  </div>
                  <h2 className="text-3xl font-bold">{items.title}</h2>
                  <p className="text-xl text-justify">{items.content}</p>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-center gap-2 cursor-pointer relative bg-black rounded-full transition-colors duration-300 ease-out w-54 h-14 overflow-hidden group mb-6">
              <span className="absolute inset-0 rounded-full scale-y-0 group-hover:scale-y-100 group-hover:scale-100 origin-top bg-[#d8ff36] transition-transform duration-300 ease-out" />
              <button className="flex items-center justify-center rounded-full h-6 w-6 cursor-pointer bg-[#D8FF36] group-hover:bg-black transition-all duration-300 ease-out group-hover:scale-105 z-10">
                <img
                  src={AddImg}
                  alt="Add Button"
                  className="h-4 w-4 group-hover:scale-105 group-hover:invert"
                />
              </button>
              <span className=' text-white group-hover:text-black z-10 text-2xl className=" text-xl"'>
                View All Posts
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Blogs;

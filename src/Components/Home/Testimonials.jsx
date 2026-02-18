import React from "react";
import StarImg1 from "../../../public/Icons/sta-fill.png";
import StarImg2 from "../../../public/Icons/star.png";
import LeftArrowImg from "../../../public/Icons/left-arrow.png";
import RightArrowImg from "../../../public/Icons/right-arrow.png";
import useEmblaCarousel from "embla-carousel-react";

const Testimonials = () => {

    const [emblaRef, emblaApi] = useEmblaCarousel({
        loop : false,
        align : "center",
        containScroll : "trimSnaps"
    });

    const goPrev = () => emblaApi?.scrollPrev();
    const goNext = () => emblaApi?.scrollNext();

  return (
    <>
      <section id="testimonials">
        <div className="md:max-w-8xl mx-auto px-6 md:px-24 pb-12 md:pb-0">
          <div className="grid md:grid-cols-2 gap-6 relative">
            <div>
              <h2 className="text-4xl md:text-6xl font-semibold">
                Testimonials
              </h2>
              <div className="flex items-center justify-start gap-2 text-xl md:text-3xl mt-3">
                <span>4.0</span>
                <button className="flex items-center justify-center gap-1 rounded-full h-8 w-36 bg-[#D8FF36]">
                  <img
                    src={StarImg1}
                    alt="Star Img"
                    className="w-4 h-4 object-contain"
                  />
                  <img
                    src={StarImg1}
                    alt="Star Img"
                    className="w-4 h-4 object-contain"
                  />
                  <img
                    src={StarImg1}
                    alt="Star Img"
                    className="w-4 h-4 object-contain"
                  />
                  <img
                    src={StarImg1}
                    alt="Star Img"
                    className="w-4 h-4 object-contain"
                  />
                  <img
                    src={StarImg2}
                    alt="Star Img"
                    className="w-4 h-4 object-contain"
                  />
                </button>{" "}
                <span>Rating from all Client's</span>
              </div>
            </div>
            <div className="md:border-l md:px-8 py-2 overflow-hidden" ref={emblaRef}>
               <div className="flex gap-8">
                    <div className="min-w-0 flex-[0_0_100%]">
                    <div className="flex flex-col gap-4">
                        <p className="text-3xl">"Anim ea labore dolore esse Lorem occaecat. Incididunt duis sunt aliquip aliquip proident qui. Cillum est sint eu labore dolore deserunt magna dolor adipisicing nostrud sint occaecat. Enim occaecat qui laboris ullamco eu veniam id fugiat eiusmod occaecat elit. In magna deserunt in duis officia ut et. Tempor commodo pariatur sint ea culpa esse voluptate."</p>
                        <h2 className="text-3xl font-semibold">Mike Cameron</h2>
                        <div className="flex gap-2">
                            <span className="text-xl">Code Quality</span>
                            <button className="flex items-center justify-center gap-1 rounded-full h-8 w-36 bg-[#D8FF36]">
                                <img
                        src={StarImg1}
                        alt="Star Img"
                        className="w-4 h-4 object-contain"
                    />
                    <img
                        src={StarImg1}
                        alt="Star Img"
                        className="w-4 h-4 object-contain"
                    />
                    <img
                        src={StarImg1}
                        alt="Star Img"
                        className="w-4 h-4 object-contain"
                    />
                    <img
                        src={StarImg1}
                        alt="Star Img"
                        className="w-4 h-4 object-contain"
                    />
                    <img
                        src={StarImg2}
                        alt="Star Img"
                        className="w-4 h-4 object-contain"
                    /> 
                            </button>
                        </div>
                    </div>
                    </div>
                    <div className="min-w-0 flex-[0_0_100%]">
                    <div className="flex flex-col gap-4">
                        <p className="text-3xl">"Anim ea labore dolore esse Lorem occaecat. Incididunt duis sunt aliquip aliquip proident qui. Cillum est sint eu labore dolore deserunt magna dolor adipisicing nostrud sint occaecat. Enim occaecat qui laboris ullamco eu veniam id fugiat eiusmod occaecat elit. In magna deserunt in duis officia ut et. Tempor commodo pariatur sint ea culpa esse voluptate."</p>
                        <h2 className="text-3xl font-semibold">Mike Cameron</h2>
                        <div className="flex gap-2">
                            <span className="text-xl">Code Quality</span>
                            <button className="flex items-center justify-center gap-1 rounded-full h-8 w-36 bg-[#D8FF36]">
                                <img
                        src={StarImg1}
                        alt="Star Img"
                        className="w-4 h-4 object-contain"
                    />
                    <img
                        src={StarImg1}
                        alt="Star Img"
                        className="w-4 h-4 object-contain"
                    />
                    <img
                        src={StarImg1}
                        alt="Star Img"
                        className="w-4 h-4 object-contain"
                    />
                    <img
                        src={StarImg1}
                        alt="Star Img"
                        className="w-4 h-4 object-contain"
                    />
                    <img
                        src={StarImg2}
                        alt="Star Img"
                        className="w-4 h-4 object-contain"
                    /> 
                            </button>
                        </div>
                    </div>
                    </div>
                    <div className="min-w-0 flex-[0_0_100%]">
                    <div className="flex flex-col gap-4">
                        <p className="text-3xl">"Anim ea labore dolore esse Lorem occaecat. Incididunt duis sunt aliquip aliquip proident qui. Cillum est sint eu labore dolore deserunt magna dolor adipisicing nostrud sint occaecat. Enim occaecat qui laboris ullamco eu veniam id fugiat eiusmod occaecat elit. In magna deserunt in duis officia ut et. Tempor commodo pariatur sint ea culpa esse voluptate."</p>
                        <h2 className="text-3xl font-semibold">Mike Cameron</h2>
                        <div className="flex gap-2">
                            <span className="text-xl">Code Quality</span>
                            <button className="flex items-center justify-center gap-1 rounded-full h-8 w-36 bg-[#D8FF36]">
                                <img
                        src={StarImg1}
                        alt="Star Img"
                        className="w-4 h-4 object-contain"
                    />
                    <img
                        src={StarImg1}
                        alt="Star Img"
                        className="w-4 h-4 object-contain"
                    />
                    <img
                        src={StarImg1}
                        alt="Star Img"
                        className="w-4 h-4 object-contain"
                    />
                    <img
                        src={StarImg1}
                        alt="Star Img"
                        className="w-4 h-4 object-contain"
                    />
                    <img
                        src={StarImg2}
                        alt="Star Img"
                        className="w-4 h-4 object-contain"
                    /> 
                            </button>
                        </div>
                    </div>
                    </div>
               </div>

            </div>
               <div className="flex gap-16 absolute -bottom-20 md:bottom-4">
                <button onClick={goPrev} className="flex items-center justify-center border rounded-full h-16 w-16 relative transition-all duration-300 cursor-pointer group">
                  <span className="absolute inset-0 scale-0 group-hover:scale-100 bg-[#D8FF36] transition-transform duration-300 ease-out origin-center rounded-full" />
                  <img
                    src={LeftArrowImg}
                    className="w-28 h-10 z-10 absolute translate-x-6 group-hover:translate-x-4 duration-300 ease-in"
                  />
                </button>
                <button onClick={goNext} className="flex items-center justify-center border rounded-full h-16 w-16 relative transition-all duration-300 cursor-pointer group">
                  <span className="absolute inset-0 scale-0 group-hover:scale-100 bg-[#D8FF36] transition-transform duration-300 ease-out origin-center rounded-full" />
                  <img
                    src={RightArrowImg}
                    className="w-28 h-10 z-10 absolute -translate-x-6 group-hover:-translate-x-4 duration-300 ease-in"
                  />
                </button>
              </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Testimonials;

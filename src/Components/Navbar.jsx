import React, { useEffect, useState } from "react";
import LogoImg from "../../public/Images/Logo/logo.png";
import MenuBarImg from "../../public/Icons/menu-bar.png";
import AddImg from "../../public/Icons/add.png";
import CloseImg from "../../public/Icons/close.png";

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);
  const [atTop, setAtTop] = useState(true);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    const handleScroll = () => {
      const currentY = window.scrollY;
      setShowNavbar(currentY < lastScrollY || currentY < 50);
      setAtTop(currentY === 0);
      lastScrollY = currentY;
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = showMenu ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showMenu]);

  const menuList = [
    { id: 1, title: "Home", section: "home" },
    { id: 2, title: "About", section: "about" },
    { id: 3, title: "Projects", section: "projects" },
    { id: 4, title: "Clients", section: "clients" },
    { id: 5, title: "Testimonials", section: "testimonials" },
    { id: 6, title: "Contact", section: "contact" },
    { id: 7, title: "Blogs", section: "blogs" },
  ];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);

    if (!element) return;

    const navHeight = 100;
    const y =
      element.getBoundingClientRect().top + window.pageYOffset - navHeight;

    window.scrollTo({
      top: y,
      behavior: "smooth",
    });

    setShowMenu(false);
  };

  return (
    <>
      <nav>
        <div
          className={`fixed top-0 left-0 w-screen px-8 md:px-32 py-8 flex items-center justify-between ${atTop ? "bg-transparent" : "bg-black/70"} z-100`}
        >
          <img
            src={LogoImg}
            alt="Logo Image"
            className="h-12 w-12 md:h-18 md:w-18 object-contain shrink-0 cursor-pointer"
          />
          {showMenu ? (
            <button
              onClick={() => setShowMenu(false)}
              className="cursor-pointer"
            >
              <img
                src={CloseImg}
                alt="Menu Button"
                className="h-10 w-10 object-contain shrink-0 invert"
              />
            </button>
          ) : (
            <button
              onClick={() => setShowMenu(true)}
              className="cursor-pointer"
            >
              <img
                src={MenuBarImg}
                alt="Close Button"
                className="h-14 w-14 object-contain shrink-0 invert"
              />
            </button>
          )}

          <div className="flex gap-6 items-center cursor-pointer group">
            <div className="relative transition-colors overflow-hidden duration-500">
              <span className="absolute inset-0 scale-x-0 group-hover:scale-x-100 duration-300 transition-transform border-b-2 origin-left border-b-[#D8FF36]" />
              <p className="text-2xl font-semibold text-white relative hidden md:block">
                Showcase
              </p>
            </div>
            <button className="cursor-pointer relative bg-white flex items-center justify-center rounded-full h-10 w-10 transition-colors duration-500 ease-out overflow-hidden">
              <span className="absolute rounded-full inset-0 bg-[#D8FF36]  scale-0 group-hover:scale-100 origin-center transition-transform duration-300 ease-out"></span>
              <img
                src={AddImg}
                alt="Plus Button"
                className="h-6 w-6 object-contain shrink-0 z-10"
              />
            </button>
          </div>
        </div>

        {showMenu && (
          <>
            <aside
              className={`fixed inset-0 ${showMenu ? "translate-y-0 opacity-100" : "-transalte-y-full opacity-0 pointer-events-none"} transition-all origin-top overflow-hidden duration-300 bg-black h-screen w-auto md:w-full z-50 `}
            >
              <div className="md:max-w-7xl mx-auto text-white text-3xl md:text-6xl flex items-center justify-start  px-24 pt-32 md:pt-40 z-50">
                <ol className="list-decimal">
                  {menuList.map((items) => (
                    <li key={items.id} className="mb-6">
                      <div
                        onClick={() => scrollToSection(items.section)}
                        className="relative transition-all hover:scale-105 hover:-translate-y-1 cursor-pointer duration-300 group"
                      >
                        <span className="absolute inset-0 scale-x-0 group-hover:scale-x-100 duration-300 transition-transform border-b-2 origin-left border-b-[#D8FF36]" />
                        <p className="font-semibold relative">{items.title}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </aside>
          </>
        )}
      </nav>
    </>
  );
};

export default Navbar;

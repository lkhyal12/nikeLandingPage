import React, { useEffect, useState } from "react";
import { hamburger } from "../assets/icons";
import { headerLogo } from "../assets/images";
import { navLinks } from "../constants/constants";
// import { navLinks } from "../constants";

const NavBar = () => {
  const [currentSetionId, setCurrentSectionId] = useState("#home");

  useEffect(() => {
    const sections = document.querySelectorAll("section");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setCurrentSectionId("#" + entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    sections.forEach((section) => {
      observer.observe(section);
    });

    return () => sections.forEach((s) => observer.unobserve(s));
  }, []);
  return (
    <header className="fixed top-0 left-0 py-4 bg-white/90  w-full z-20 padding-x ">
      <nav className="flex justify-between items-center max-container">
        <a href="/">
          <img
            src={headerLogo}
            alt="logo"
            height={29}
            width={129}
            className="m-0 w-[129px] h-[29px]"
          />
        </a>
        <ul className="flex-1 flex justify-center items-center gap-16 max-lg:hidden">
          {navLinks.map((link) => {
            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  className={` leading-normal text-lg ${
                    currentSetionId == link.href
                      ? "text-gray-900 font-bold"
                      : "text-gray-500 font-medium"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>
        <div className="hidden max-lg:block">
          <img
            src={hamburger}
            alt="menu"
            width={25}
            height={25}
            className="cursor-pointer"
          />
        </div>
      </nav>
    </header>
  );
};

export default NavBar;

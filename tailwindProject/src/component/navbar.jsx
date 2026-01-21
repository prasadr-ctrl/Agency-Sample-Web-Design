import React, { useState, useEffect } from "react";

const navLinks = [
  { name: "Home", href: "#" },
  { name: "About us", href: "#section2" },
  { name: "Services", href: "#section7" },
  { name: "Blog", href: "#section9" },
];

const NavLinks = ({ links, activeSection }) => {
  const handleClick = (e, href) => {
    e.preventDefault();
    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <nav className="items-center hidden space-x-17 md:flex">
      {links.map((link) => (
        <a
          key={link.name}
          href={link.href}
          onClick={(e) => handleClick(e, link.href)}
          className={`relative flex items-center font-poppins font-medium transition-colors ${
            activeSection === link.href
              ? "text-[#1090CB]"
              : "text-[#545454] hover:text-[#1090CB]"
          }`}
        >
          {activeSection === link.href && (
            <span className="absolute -left-4 -top-1 text-[#08D3BB] text-2xl leading-none">
              •
            </span>
          )}
          {link.name}
        </a>
      ))}
    </nav>
  );
};

const MobileMenu = ({ isMenuOpen, links, activeSection }) => {
  const handleClick = (e, href) => {
    e.preventDefault();
    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div
      className={`md:hidden ${
        isMenuOpen ? "block" : "hidden"
      } bg-white border-t border-gray-200 px-6 py-4 space-y-4`}
    >
      {links.map((link) => (
        <a
          key={link.name}
          href={link.href}
          onClick={(e) => handleClick(e, link.href)}
          className={`relative block font-poppins font-medium text-[60px] text-center transition-colors ${
            activeSection === link.href
              ? "text-[#1090CB]"
              : "text-[#545454] hover:text-[#1090CB]"
          }`}
        >
          {activeSection === link.href && (
            <span className="absolute left-1/2 -translate-x-[140px] -top-4 text-[#08D3BB] text-7xl leading-none">
              •
            </span>
          )}
          {link.name}
        </a>
      ))}

      <a
        href="#section10"
        onClick={(e) => handleClick(e, '#section10')}
        className="block bg-[#1090CB] hover:bg-[#0e82b8] text-white text-[62px] px-12 py-5 rounded-[10px] font-poppins font-medium transition-colors text-center mx-auto w-fit"
      >
        Contact us
      </a>
    </div>
  );
};

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#");

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;

      // Check section9 (Blog)
      const section9 = document.getElementById("section9");
      if (section9 && scrollPosition >= section9.offsetTop && scrollPosition < section9.offsetTop + section9.offsetHeight) {
        setActiveSection("#section9");
        return;
      }

      // Check section7 (Services)
      const section7 = document.getElementById("section7");
      if (section7 && scrollPosition >= section7.offsetTop && scrollPosition < section7.offsetTop + section7.offsetHeight) {
        setActiveSection("#section7");
        return;
      }

      // Check section2, section4, section5, section6 (About us)
      const aboutSections = ["section6", "section5", "section4", "section2"];
      for (const sectionId of aboutSections) {
        const element = document.getElementById(sectionId);
        if (element && scrollPosition >= element.offsetTop && scrollPosition < element.offsetTop + element.offsetHeight) {
          setActiveSection("#section2");
          return;
        }
      }

      setActiveSection("#");
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-[9999] w-full bg-white shadow-md">
      <div className="flex items-center justify-between w-full px-4 py-6 lg:py-4">
        <div className="font-poppins font-bold text-[72px] lg:text-[29px] leading-[100%] text-[#1090CB] lg:ml-10">
          LOGO
        </div>

        <div className="flex items-center space-x-4 md:space-x-17">
          <NavLinks links={navLinks} activeSection={activeSection} />

          <a
            href="#section10"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#section10')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="hidden md:inline-block bg-[#1090CB] hover:bg-[#0e82b8] text-white px-4 lg:px-6 py-2 lg:py-3 rounded-[10px] font-poppins font-medium text-[14px] lg:text-[16px] transition-colors lg:mr-10"
          >
            Contact us
          </a>
        </div>

        <button
          onClick={toggleMenu}
          className="md:hidden text-[#545454] focus:outline-none focus:text-[#1090CB] transition-colors"
          aria-label="Toggle menu"
        >
          <svg
            className="w-18 h-18"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            {isMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      <MobileMenu isMenuOpen={isMenuOpen} links={navLinks} activeSection={activeSection} />
    </header>
  );
}

export default Navbar;

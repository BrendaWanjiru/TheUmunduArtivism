"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState({
    ourWork: false,
    programs: false,
    resources: false,
  });

  const navItems = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Mission & Vision", href: "#mission" },
    {
      label: "Our Work",
      dropdown: [
        { label: "Impact", href: "#action" },
        { label: "Action", href: "#impact" },
        { label: "Core Values", href: "#core-values" },
        { label: "Leadership", href: "#founding-board" },
      ],
    },
    {
      label: "Programs",
      dropdown: [
        { label: "Talent", href: "#talent" },
        { label: "Partners", href: "#partners" },
      ],
    },
    {
      label: "Resources",
      dropdown: [
        { label: "Blog", href: "#blog" },
        { label: "Media", href: "#media" },
      ],
    },
    
    { label: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleDropdown = (key) => {
    setDropdownOpen((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  // Handles link click: smooth scroll and close menus
  const handleLinkClick = (href, dropdownKey) => {
    const section = document.querySelector(href);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }

    // Close mobile menu
    setMenuOpen(false);

    // Close dropdown if needed
    if (dropdownKey) {
      setDropdownOpen((prev) => ({
        ...prev,
        [dropdownKey]: false,
      }));
    }
  };

  return (
    <nav
      className={`fixed w-full z-50 px-6 py-4 flex justify-between items-center transition-all duration-300 ${
        scrolled
          ? "bg-[#F7EFE8]/95 shadow-lg backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 md:gap-4">
        <Image src="/images/logo1.png" alt="Umundu Logo" width={50} height={50} />
        <h1 className="text-2xl md:text-3xl font-extrabold text-[#4B2E2E] tracking-wide">
          The Umundu Artivism
        </h1>
      </div>

      {/* Desktop Menu */}
      <div className="hidden md:flex gap-6 lg:gap-8 items-center relative">
        {navItems.map((item) =>
          item.dropdown ? (
            <div key={item.label} className="relative group">
              <button
                onClick={() =>
                  toggleDropdown(item.label.replace(/\s/g, "").toLowerCase())
                }
                className="text-[#4B2E2E] font-semibold px-3 py-2 rounded-md border-2 border-transparent hover:border-[#D4A373] hover:text-[#D4A373] transition-all duration-300"
              >
                {item.label}
              </button>
              <div
                className={`absolute top-full left-0 mt-2 w-48 bg-[#F7EFE8]/95 shadow-lg rounded-lg py-2 flex flex-col gap-1 transition-all duration-300 ${
                  dropdownOpen[item.label.replace(/\s/g, "").toLowerCase()]
                    ? "opacity-100 visible"
                    : "opacity-0 invisible"
                }`}
              >
                {item.dropdown.map((dd) => (
                  <button
                    key={dd.label}
                    onClick={() =>
                      handleLinkClick(
                        dd.href,
                        item.label.replace(/\s/g, "").toLowerCase()
                      )
                    }
                    className="text-left px-4 py-2 text-[#4B2E2E] hover:text-[#D4A373] hover:bg-[#FFEAB6]/50 transition-colors duration-300 rounded-md"
                  >
                    {dd.label}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <button
              key={item.label}
              onClick={() => handleLinkClick(item.href)}
              className="text-[#4B2E2E] font-semibold px-3 py-2 rounded-md border-2 border-transparent hover:border-[#D4A373] hover:text-[#D4A373] transition-all duration-300"
            >
              {item.label}
            </button>
          )
        )}
      </div>

      {/* Mobile Hamburger */}
      <div className="md:hidden">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex flex-col gap-1 w-6 h-6 justify-center items-center"
        >
          <span
            className={`h-0.5 w-full bg-[#4B2E2E] transition-transform ${
              menuOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`h-0.5 w-full bg-[#4B2E2E] transition-opacity ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`h-0.5 w-full bg-[#4B2E2E] transition-transform ${
              menuOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-[#F7EFE8]/95 shadow-lg flex flex-col items-center gap-2 py-4 md:hidden border-t border-[#D4A373]/40">
          {navItems.map((item) =>
            item.dropdown ? (
              <div key={item.label} className="w-full flex flex-col items-center">
                <button
                  onClick={() =>
                    toggleDropdown(item.label.replace(/\s/g, "").toLowerCase())
                  }
                  className="w-11/12 text-left px-4 py-2 text-[#4B2E2E] font-semibold hover:text-[#D4A373] hover:bg-[#FFEAB6]/50 rounded-md transition-colors duration-300"
                >
                  {item.label}
                </button>
                {dropdownOpen[item.label.replace(/\s/g, "").toLowerCase()] &&
                  item.dropdown.map((dd) => (
                    <button
                      key={dd.label}
                      onClick={() =>
                        handleLinkClick(
                          dd.href,
                          item.label.replace(/\s/g, "").toLowerCase()
                        )
                      }
                      className="w-11/12 text-left px-6 py-2 text-[#4B2E2E] hover:text-[#D4A373] hover:bg-[#FFEAB6]/50 rounded-md transition-colors duration-300"
                    >
                      {dd.label}
                    </button>
                  ))}
              </div>
            ) : (
              <button
                key={item.label}
                onClick={() => handleLinkClick(item.href)}
                className="w-11/12 text-center px-4 py-2 text-[#4B2E2E] font-semibold hover:text-[#D4A373] hover:bg-[#FFEAB6]/50 rounded-md transition-colors duration-300"
              >
                {item.label}
              </button>
            )
          )}
        </div>
      )}
    </nav>
  );
}

import { useState } from "react";
import {
  FaInstagram,
  FaTwitter,
  FaBars,
  FaTimes,
  FaSearch,
} from "react-icons/fa";
import { MdLocalPhone, MdLockOutline, MdOutlineMail } from "react-icons/md";
import { RiFacebookFill } from "react-icons/ri";
import logo from "../assets/logo.png";

function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const menuItems = [
    "Home",
    "Destinations",
    "Packages",
    "Honeymoon Tours",
    "Blog",
    "About Us",
    "Contact",
  ];

  return (
    <>
      <header className="bg-black/40 absolute top-0 left-0 w-full z-50 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="hidden md:block">
            <div className="flex justify-between items-center px-4 py-2 text-sm">
              <div className="flex gap-6 items-center">
                <span className="flex items-center gap-2">
                  <MdLocalPhone /> +92 321 410 6223
                </span>
                <span className="flex items-center gap-2">
                  <MdOutlineMail /> info@pakistantravelplaces.com
                </span>
              </div>

              <div className="flex gap-4 items-center">
                <RiFacebookFill />
                <FaTwitter />
                <FaInstagram />
                <span className="flex items-center gap-1">
                  <MdLockOutline /> Login
                </span>
              </div>
            </div>
          </div>
          <div className="flex justify-between items-center px-4 py-3">
            <img src={logo} alt="Logo" className="w-48 md:w-56" />

            <nav className="hidden lg:flex gap-8 font-medium items-center">
              {menuItems.map((item) => (
                <a
                  key={item}
                  href="#"
                  className="relative pb-3 text-white cursor-pointer
             after:content-['']
             after:absolute
             after:left-0
             after:bottom-0
             after:w-0
             after:h-[2px]
             after:bg-[#468ae7]
             after:transition-all
             after:duration-300
             hover:after:w-full"
                >
                  {item}
                </a>
              ))}
              <FaSearch className="ml-4 cursor-pointer" />
            </nav>
            <button className="lg:hidden text-2xl" onClick={toggleMobileMenu}>
              <FaBars />
            </button>
          </div>
        </div>
      </header>

      {isMobileMenuOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/50 bg-opacity-40 z-40"
            onClick={toggleMobileMenu}
          ></div>

          <div
            className={`fixed top-0 right-0 h-full w-64 bg-white shadow-lg z-50 p-5
  transform transition-transform duration-300 ease-in-out
  ${isMobileMenuOpen ? "translate-x-0" : "translate-x-full"}`}
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-sm font-semibold text-gray-800">Menu</h2>
              <FaTimes
                className="h-5 w-5 text-gray-700 cursor-pointer"
                onClick={toggleMobileMenu}
              />
            </div>

            <nav className="flex flex-col">
              {menuItems.map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-gray-800 text-sm font-medium py-4 border-b border-gray-200"
                  onClick={toggleMobileMenu}
                >
                  {item}
                </a>
              ))}
            </nav>
            <div className="flex items-center bg-gray-100 border border-gray-300 rounded-md px-2 mt-4">
              <FaSearch className="text-gray-600 h-5 w-5 mr-1" />
              <input
                type="text"
                placeholder="Search..."
                className="bg-transparent p-3 text-black w-full outline-none"
              />
            </div>
          </div>
        </>
      )}
    </>
  );
}

export default Header;

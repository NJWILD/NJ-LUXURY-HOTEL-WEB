import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
function Contact() {
  const [navBg, setNavBg] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: false, // whether animation should happen only once
      offset: 100,
    });
    const handleScroll = () => setNavBg(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <section className="relative w-full h-140 overflow-hidden font-montserrat">
        <img
          src="https://plus.unsplash.com/premium_photo-1682089297123-85459da8036b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/70"></div>
        {/* Navbar */}
        <nav
          className={`fixed top-0 left-0 w-full z-20 transition-all duration-500 bg-white ${
            navBg ? "bg-black/90 shadow-lg" : "bg-transparent"
          }`}
        >
          <div className="flex justify-between items-center px-6 md:px-10 py-8 text-black relative">
            {/* Left: Desktop Nav Links */}
            <ul className="hidden md:flex gap-10 text-lg">
              <li className="hover:text-[#D4AF37] cursor-pointer transition">
                <Link to="/">Home</Link>
              </li>
              <li className="hover:text-[#D4AF37] cursor-pointer transition">
                <Link to="/about">About</Link>
              </li>

              {/* Dropdown */}
              <li className="relative group cursor-pointer transition text-white">
                <div className="hover:text-[#D4AF37] flex items-center gap-1 text-black">
                  All Pages ▾
                </div>

                <ul className="absolute left-0 mt-3 bg-black/90 shadow-lg rounded-lg w-48 text-sm flex flex-col opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                  {[
                    { name: "Homepage", path: "/" },
                    { name: "About Us", path: "/about" },
                    { name: "Rooms", path: "/rooms" },
                    { name: "Pricing", path: "/pricing" },
                    { name: "Service", path: "/service" },
                    { name: "Gallery", path: "/gallery" },
                    { name: "Facilities", path: "/facilities" },
                    { name: "Contact", path: "/contact" },
                  ].map((page) => (
                    <li key={page.name}>
                      <Link
                        to={page.path}
                        className="block px-4 py-2 hover:bg-[#D4AF37]/20 transition"
                      >
                        {page.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
              <li className="hover:text-[#D4AF37] cursor-pointer transition">
                Contact
              </li>
            </ul>

            {/* Center: Logo */}
            <div className="absolute xl:left-1/2 lg:left-160 md:left-160 text-center left-1/2 transform -translate-x-1/2 text-xl font-serif text-white tracking-widest">
              <h1 className="text-2xl text-[#D4AF37] font-montez font-bold">
                Six Cloud
              </h1>
              <p className="text-[15px] text-black">5 Star Hotel</p>
            </div>

            {/* Right: Mobile Menu Button */}
            <button
              className="md:hidden text-3xl focus:outline-none z-30 ml-auto"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>

          {/* Mobile Menu */}
          <div
            className={`fixed top-0 right-0 h-screen w-3/4 bg-black/80 text-white flex flex-col justify-center items-center gap-10 text-2xl transform transition-transform duration-500 md:hidden z-20 ${
              menuOpen ? "translate-x-0" : "translate-x-full"
            }`}
          >
            <div className="cursor-pointer hover:text-[#D4AF37]">
              <Link to="/">Home</Link>
            </div>
            <div className="cursor-pointer hover:text-[#D4AF37]">
              <Link to="/about">About</Link>
            </div>

            {/* Mobile Dropdown */}
            <div className="flex flex-col items-center">
              <button
                className="cursor-pointer hover:text-[#D4AF37] flex items-center gap-2"
                onClick={() => setDropdownOpen(!dropdownOpen)}
              >
                All Pages {dropdownOpen ? "▲" : "▼"}
              </button>

              {dropdownOpen && (
                <div className="mt-4 flex flex-col gap-3 text-base text-center">
                  {[
                    { name: "Homepage", path: "/" },
                    { name: "About Us", path: "/about" },
                    { name: "Rooms", path: "/rooms" },
                    { name: "Pricing", path: "/pricing" },
                    { name: "Service", path: "/service" },
                    { name: "Gallery", path: "/gallery" },
                    { name: "Facilities", path: "/facilities" },
                    { name: "Contact", path: "/contact" },
                  ].map((page) => (
                    <Link
                      key={page.name}
                      to={page.path}
                      className="hover:text-[#D4AF37] transition"
                      onClick={() => setDropdownOpen(false)} // closes menu after clicking
                    >
                      {page.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="cursor-pointer hover:text-[#D4AF37]">
              <Link to="/contact">Contact</Link>
            </div>
          </div>
        </nav>
        {/* Hero Content */}
        <div className=" mt-10 relative z-10 flex flex-col justify-center items-center h-full text-center text-white px-4">
          <h1
            className="text-5xl md:text-8xl tracking-wide text-white font-serif drop-shadow-lg"
            data-aos="fade-up"
          >
            Contact
          </h1>
        </div>
      </section>
      {/**Contact Section */}

      <section className="min-h-screen  bg-[#FFF8E7] flex flex-wrap justify-around px-4 py-10">
        <form action="" className="mt-15">
          <h1 className="text-[#121212] text-3xl font-serif">Get in Touch</h1>
          <br />
          <textarea
            className="md:w-3xl w-80 h-50 border border-gray-400"
            placeholder=" Enter Message"
            required
          ></textarea>
          <br />
          <br />
          <input
            type="text"
            id=""
            className="border md:w-92 w-80 h-10  border-gray-400"
            placeholder=" Enter Your Name"
            required
          />
          <input
            type="email"
            id=""
            className="border md:w-90 w-80 h-10 md:ml-10 md:mt-0 mt-7  border-gray-400"
            placeholder=" Email"
            required
          />
          <br />
          <br />
          <br />
          <input
            type="text"
            id=""
            className="border md:w-3xl w-80 h-10  border-gray-400"
            placeholder=" Enter Subject"
            required
          />
          <br />
          <br />
          <br />
          <button
            type="submit"
            className=" text-[#DEB887] px-12 py-3 border border-[#DEB887] hover:bg-[#DEB887] hover:text-white cursor-pointer transition-all ease-in-out duration-300"
          >
            SEND MESSAGE
          </button>
        </form>

        <div className="mt-28">
          <div className=" md:w-full  w-90">
            <p className="text-gray-900 text-2xl ">Reservation</p>
            <p className="text-[#DEB887] text-lg font-semibold font-montserratAlt">
              855 100 4422
            </p>
          </div>
          <br />
          <div className=" md:w-full  w-90">
            <p className="text-gray-900 text-2xl">Email</p>
            <p className="text-[#DEB887] text-lg font-semibold font-montserratAlt">
              info@example.com
            </p>
          </div>
          <br />
          <div className=" md:w-full  w-90">
            <p className="text-gray-900 text-2xl">Address</p>
            <p className="text-[#DEB887] font-semibold text-lg font-montserratAlt">
              34 Madison Street, NY, USA 1000
            </p>
          </div>
        </div>
      </section>
      {/* Contact Section */}
      <section
        className="flex justify-evenly px-10  xl:py-0  lg:py-0  md:py-10 py-10 flex-wrap items-center "
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1423784346385-c1d4dac9893a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170')",
          minHeight: "100vh",
        }}
      >
        {/* LEFT SIDE */}
        <div className="flex-3" data-aos="zoom-in">
          <span
            className="material-icons  text-[#D4AF37] "
            style={{ fontSize: "30px" }}
          >
            star star star star star
          </span>
          <br />
          <p className="text-[1.6rem] text-white leading-normal font-serif">
            Each Of Our Guest Rooms Feature a Private Bath, Wi-Fi, Cable
            Television And Include Full Breakfast
          </p>
          <br />
          <p className="text-white text-xl">
            📍 12 Ocean Drive, Lagos, Nigeria
          </p>
          <br />

          <p className="text-white text-xl">📞 +234 908 123 4567</p>
          <br />
          <p className="text-white text-xl">📧 info@sixcloudhotel.com</p>
        </div>

        {/* RIGHT SIDE */}
        <div
          className="flex-3 flex justify-center gap-15 flex-wrap bg-white p-5 py-14 xl:mt-10 lg:mt-7 md:mt-7 mt-7"
          data-aos="fade-in"
        >
          <h1 className="text-3xl  text-[#D4AF37] font-montserrat font-bold text-center">
            Book A Room
          </h1>
          <form action="">
            <input
              type="text"
              placeholder="First Name"
              className="border-b border-gray-300 w-50 xl:ml-20 lg:ml-20 md:ml-20 outline-0 text-xl py-3"
              required
            />
            <input
              type="text"
              placeholder="Last Name"
              className="border-b border-gray-300 w-50 xl:ml-20 lg:ml-20 md:ml-20 outline-0 text-xl py-3"
              required
            />

            <input
              type="email"
              placeholder="Email"
              className="border-b border-gray-300 w-50 xl:ml-20 lg:ml-20 md:ml-20 outline-0 text-xl py-3"
              required
            />
            <input
              type="text"
              placeholder="Phone"
              className="border-b border-gray-300 w-50 xl:ml-20 lg:ml-20 md:ml-20 xl:mt-7 lg:mt-7 md:mt-7 outline-0 text-xl py-3"
              required
            />
            <textarea
              className="border-b border-gray-300 w-full xl:mt-7 lg:mt-7 md:mt-7 py-7 outline-0"
              required
              placeholder="Enter Text Here"
            ></textarea>
            <button
              type="submit"
              className=" text-[#D4AF37] rounded-full xl:px-50 lg:px-50 md:px-50 px-20 py-4 border border-[#D4AF37] bg-white hover:bg-[#D4AF37] hover:text-white transition-all duration-300 cursor-pointer mt-8"
            >
              CHECK AVAILABILITY
            </button>
          </form>
        </div>
      </section>

      {/**Footer */}
      <footer className="bg-[#121212] text-white px-6 md:px-20 py-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Logo and Description */}
          <div>
            <h1 className="text-3xl font-montez text-[#D4AF37]">Six Cloud</h1>
            <p className="text-sm mt-2 text-gray-300">5 Star Hotel</p>
            <p className="mt-6 text-gray-400 leading-relaxed">
              Experience luxury and comfort at Six Cloud Hotel, where elegance
              meets tranquility for a perfect stay.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="text-xl font-semibold mb-4 text-[#D4AF37]">
              Quick Links
            </h2>
            <ul className="space-y-3 text-gray-300">
              {[
                { name: "Home", path: "/" },
                { name: "About", path: "/about" },
                { name: "Rooms", path: "/rooms" },
                { name: "Facilities", path: "/facilities" },
                { name: "Contact", path: "/contact" },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="hover:text-[#D4AF37] transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h2 className="text-xl font-semibold mb-4 text-[#D4AF37]">
              Contact Us
            </h2>
            <ul className="space-y-3 text-gray-300 text-sm">
              <li>📍 12 Ocean Drive, Lagos, Nigeria</li>
              <li>📞 +234 908 123 4567</li>
              <li>
                📧{" "}
                <a
                  href="mailto:info@sixcloudhotel.com"
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  info@sixcloudhotel.com
                </a>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h2 className="text-xl font-semibold mb-4 text-[#D4AF37]">
              Follow Us
            </h2>
            <div className="flex gap-5 text-2xl">
              <a href="#" className="hover:text-amber-500 transition">
                <i className="fa-brands fa-facebook-f"></i>
              </a>
              <a href="#" className="hover:text-amber-500 transition">
                <i className="fa-brands fa-instagram"></i>
              </a>
              <a href="#" className="hover:text-amber-500 transition">
                <i className="fa-brands fa-twitter"></i>
              </a>
              <a href="#" className="hover:text-amber-500 transition">
                <i className="fa-brands fa-whatsapp"></i>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-800 pt-6 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} Six Cloud Hotel. All rights reserved.
        </div>
      </footer>
    </>
  );
}

export default Contact;

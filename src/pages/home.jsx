import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
function Home() {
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
      <section className="relative w-full h-180 overflow-hidden font-montserrat">
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src="https://assets.mixkit.co/videos/4019/4019-720.mp4"
          autoPlay
          loop
          muted
          playsInline
        ></video>

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>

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
                <Link to="/contact">Contact</Link>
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
        <div
          className=" mt-10 relative z-10 flex flex-col justify-center items-center h-full text-center text-white px-4"
          data-aos="fade-up"
        >
          <h1 className="text-[3.3rem] md:text-8xl tracking-wide text-white font-serif drop-shadow-lg">
            Enjoy A Luxury <br />
            Experience.
          </h1>
          <button className="mt-10 bg-[#D4AF37] text-white cursor-pointer px-10 py-4 rounded-full text-lg font-semibold hover:bg-[#e8c46a] transition duration-300">
            <Link to="/contact">Book Now</Link>
          </button>
        </div>
      </section>

      {/**About Section */}

      <section className="min-h-screen bg-[#FFF8E7]">
        <div className=" flex justify-center xl:p-30 lg:p-40 md:p-10 p-5 gap-30 flex-wrap xl:flex-nowrap lg:flex-nowrap md:flex-nowrap">
          <div className="flex-col">
            <div>
              <h1
                className="text-xl text-[#D4AF37]  xl:mt-0 lg:mt-0 md:mt-10 mt-20"
                data-aos="flip-up"
              >
                ABOUT SIX CLOUD
              </h1>
              <br />
              <br />
              <h1 className="font-serif text-black text-[2.5rem] leading-12">
                Experience the absolute highest standards of hospitality,
                provided with utmost care.
              </h1>
              <br />
              <img
                src="https://framerusercontent.com/images/My24jFZ5AlaiHfFG843JtepZAug.png?scale-down-to=1024&width=2056&height=2240"
                alt=""
                className="w-100 h-100 object-cover xl:ml-10 lg:ml-10 md:ml-0 ml-0"
                data-aos="zoom-in"
              />
            </div>
          </div>
          <div className="flex-col">
            <img
              src="https://framerusercontent.com/images/CrBS4l7LwgLqqZGNdoU0wi0Qb9E.png?scale-down-to=1024&width=2056&height=2240"
              alt=""
              className="w-100 h-100 object-cover xl:mt-0 lg:mt-0 md:mt-10 mt-10"
              data-aos="zoom-in"
            />{" "}
            <br />
            <br />
            <p className="text-gray-800 text-xl" data-aos="slide-up">
              Our staff is dedicated to ensuring your stay is flawless. Expect
              personalized attention that anticipates your preferences, whether
              it's arranging reservations or fulfilling special requests.
            </p>
            <br />
            <li
              className="text-[#D4AF37] text-xl list-inside"
              data-aos="fade-in"
            >
              <Link to="/about">More About Us</Link>
            </li>
          </div>
        </div>
      </section>
      {/**Accommodation Section */}

      <section className="min-h-screen bg-[#121212]">
        <div className="flex flex-wrap justify-around p-20 gap-20">
          <div>
            <h1 className="text-[#D4AF37] text-xl">ACCOMODATION</h1>
            <br />
            <h1 className="text-white text-5xl font-serif" data-aos="slide-up">
              Room / Suits
            </h1>
          </div>
          <div>
            <p className="text-gray-300 text-lg" data-aos="fade-up">
              Our hotel offers 30 double, and 5 single rooms <br /> as well as
              36 suites and junior suites.
            </p>
            <br />
            <li
              className="text-[#D4AF37] text-xl list-inside"
              data-aos="slide-up"
            >
              <Link to="/rooms">View All Rooms</Link>
            </li>
          </div>
        </div>
        <div className="flex flex-wrap justify-center gap-5 ">
          <div data-aos="zoom-in">
            <img
              src="https://framerusercontent.com/images/3JEmkyfQcKudy7CnshNV7I4idM.png?width=832&height=760"
              alt=""
              className="w-80 h-100 object-cover"
            />
            <div className="relative -top-25">
              <h1 className="text-white text-xl relative left-5">Cozy Room</h1>
              <p className="text-gray-300 text-lg relative left-5">
                Price from $132.0 <br /> Night
              </p>
              <button className="relative -top-17 left-45 bg-[#D4AF37] text-white cursor-pointer px-5 py-3  text-lg font-semibold hover:bg-[#e8c46a] transition duration-300">
                <Link to="/contact">Book Now</Link>
              </button>
            </div>
          </div>
          <div data-aos="zoom-in">
            <img
              src="https://framerusercontent.com/images/2eeefn23zcLHapVeCuWJQpC399w.png?width=832&height=760"
              alt=""
              className="w-80 h-100 object-cover"
            />
            <div className="relative -top-25">
              <h1 className="text-white text-xl relative left-5">
                Deluxe Room
              </h1>
              <p className="text-gray-300 text-lg relative left-5">
                Price from $132.0 <br /> Night
              </p>
              <button className="relative -top-17 left-45 bg-[#D4AF37] text-white cursor-pointer px-5 py-3  text-lg font-semibold hover:bg-[#e8c46a] transition duration-300">
                <Link to="/contact">Book Now</Link>
              </button>
            </div>
          </div>
          <div data-aos="zoom-in">
            <img
              src="https://framerusercontent.com/images/sC834Mb0pIrYhO14BLqdsHCVww.png?width=832&height=760"
              alt=""
              className="w-80 h-100 object-cover"
            />
            <div className="relative -top-25">
              <h1 className="text-white text-xl relative left-5">
                Modern Room
              </h1>
              <p className="text-gray-300 text-lg relative left-5">
                Price from $132.0 <br /> Night
              </p>
              <button className="relative -top-17 left-45 bg-[#D4AF37] text-white cursor-pointer px-5 py-3  text-lg font-semibold hover:bg-[#e8c46a] transition duration-300">
                <Link to="/contact">Book Now</Link>
              </button>
            </div>
          </div>
          <div className="xl:-mt-30" data-aos="zoom-in">
            <img
              src="https://framerusercontent.com/images/1fA1tgvPuwyfd9428EarhrBn0c.png?width=832&height=760"
              alt=""
              className="w-80 h-100 object-cover"
            />
            <div className="relative -top-25">
              <h1 className="text-white text-xl relative left-5">
                Family Suit
              </h1>
              <p className="text-gray-300 text-lg relative left-5">
                Price from $132.0 <br /> Night
              </p>
              <button className="relative -top-17 left-45 bg-[#D4AF37] text-white cursor-pointer px-5 py-3  text-lg font-semibold hover:bg-[#e8c46a] transition duration-300">
                <Link to="/contact">Book Now</Link>
              </button>
            </div>
          </div>
          <div className="xl:-mt-30" data-aos="zoom-in">
            <img
              src="https://framerusercontent.com/images/5EINeTGA6wdZzuJjIoZHKUxiI.png?width=1712&height=760"
              alt=""
              className="xl:w-165 lg:w-165 md:w-165 w-80 h-100 object-cover"
            />
            <div className="relative -top-25">
              <h1 className="text-white text-lg relative left-5">
                Grand Luxury Room
              </h1>
              <p className="text-gray-300 text-lg relative left-5">
                Price from $132.0 <br /> Night
              </p>
              <button className="relative -top-17 xl:left-130 lg:left-130 md:left-130 left-48 bg-[#D4AF37] text-white cursor-pointer px-5 py-3  text-lg font-semibold hover:bg-[#e8c46a] transition duration-300">
                <Link to="/contact">Book Now</Link>
              </button>
            </div>
          </div>
        </div>
        <div data-aos="fade-in" className="relative perspective-normal">
          <img
            src="https://framerusercontent.com/images/YrRW9ylQ7WMvW9GMmtu9Wk92LZU.jpg?width=4096&height=2720"
            alt=""
            className="w-full h-100 object-cover"
          />
          <div className="bg-white absolute top-35 xl:left-65 flex  transform transition-transform duration-500 ease-out hover:rotate-y-12 hover:-rotate-x-6 hover:scale-105 hover:shadow-2xl">
            <button className="bg-[#D4AF37]">
              {" "}
              <span
                className="material-icons  text-white "
                style={{ fontSize: "120px" }}
              >
                play_arrow
              </span>
            </button>
            <h1 className="text-black text-[1.5rem] py-10 px-7 font-lucky tracking-[2px]">
              Take A Tour Inside Our Hotel
            </h1>
          </div>
        </div>
      </section>
      {/**Services Section */}

      <section className="min-h-screen bg-[#FFF8E7]">
        <div className="md:p-30 p-20">
          <h1 className="text-[#D4AF37] text-xl">OUR SERVICES</h1>
          <br />
          <h1 className="text-black text-[2.5rem] font-serif">
            Hotel Facilities
          </h1>
        </div>
        <div
          className="flex justify-center flex-wrap gap-10 px-10"
          data-aos="zoom-in"
        >
          <div className="border border-gray-400 px-8 py-5 w-70">
            <span
              className="material-icons  text-[#D4AF37] "
              style={{ fontSize: "70px" }}
            >
              wifi
            </span>
            <br />
            <h1 className="text-black font-serif text-2xl">High Speed Wifi</h1>
            <p className="text-gray-700 text-[15px] mt-3">
              With our service you may enjoy the finest life in our resort.
            </p>
          </div>
          <div className="border  border-gray-400 px-8 py-5 w-70">
            <span
              className="material-icons  text-[#D4AF37] "
              style={{ fontSize: "70px" }}
            >
              time_to_leave
            </span>
            <br />
            <h1 className="text-black font-serif text-2xl">
              Pick & Drop Facility
            </h1>
            <p className="text-gray-700 text-[15px] mt-3">
              With our service you may enjoy the finest life in our resort.
            </p>
          </div>{" "}
          <div className="border  border-gray-400 px-8 py-5 w-70">
            <span
              className="material-icons  text-[#D4AF37] "
              style={{ fontSize: "70px" }}
            >
              room_service
            </span>
            <br />
            <h1 className="text-black font-serif text-2xl">Room Service</h1>
            <p className="text-gray-700 text-[15px] mt-3">
              With our service you may enjoy the finest life in our resort.
            </p>
          </div>{" "}
          <div className="border   border-gray-400 px-8 py-5 w-70">
            <span
              className="material-icons  text-[#D4AF37] "
              style={{ fontSize: "70px" }}
            >
              pool
            </span>
            <br />
            <h1 className="text-black font-serif text-2xl">Swimming Pool</h1>
            <p className="text-gray-700 text-[15px] mt-3">
              With our service you may enjoy the finest life in our resort.
            </p>
          </div>{" "}
          <div className="border  border-gray-400 px-8 py-5 w-70">
            <span
              className="material-icons  text-[#D4AF37] "
              style={{ fontSize: "70px" }}
            >
              restaurant
            </span>
            <br />
            <h1 className="text-black font-serif text-2xl">
              Breakfast Included
            </h1>
            <p className="text-gray-700 text-[15px] mt-3">
              With our service you may enjoy the finest life in our resort.
            </p>
          </div>{" "}
          <div className="border border-gray-400 px-8 py-5 w-70">
            <span
              className="material-icons  text-[#D4AF37] "
              style={{ fontSize: "70px" }}
            >
              shower
            </span>
            <br />
            <h1 className="text-black font-serif text-2xl">Shower Bathtub</h1>
            <p className="text-gray-700 text-[15px] mt-3">
              With our service you may enjoy the finest life in our resort.
            </p>
          </div>
        </div>
        <div className="bg-[#FFF8E7] mt-20 xl:p-20">
          <div className="flex justify-center flex-wrap gap-10">
            <video
              className="w-160 h-50 object-cover"
              src="https://assets.mixkit.co/videos/49555/49555-720.mp4"
              autoPlay
              loop
              muted
              playsInline
            ></video>
            <img
              src="https://framerusercontent.com/images/3YTrYeBM4wAAckg1Aux4vTgy8lY.png?width=800&height=640"
              alt=""
              className="w-80 h-50 object-cover"
            />

            <video
              className="w-80 h-50 object-cover"
              src="https://assets.mixkit.co/videos/15642/15642-720.mp4"
              autoPlay
              loop
              muted
              playsInline
            ></video>

            <img
              src="https://framerusercontent.com/images/TzRrNGs41MZWZjP9NjLnJJVOHbg.png?width=800&height=862"
              alt=""
              className="w-160 h-50 object-cover "
            />
          </div>
        </div>
      </section>

      {/**Testimonial Section */}

      <section className=" min-h-screen bg-[#E5E4E4] py-30">
        <div className="flex justify-center" data-aos="zoom-in">
          <img
            src="https://framerusercontent.com/images/z0Ri8m3FOc4CQSMgN7b9zCmkvg.png?width=200&height=200"
            alt=""
            className="w-50 h-50 rounded-full"
          />
        </div>
        <br />
        <p
          className="text-2xl text-black font-instruSerif text-center"
          data-aos="zoom-in"
        >
          “ I also had the pleasure of dining at the hotel's restaurant, and the
          culinary <br /> experience was nothing short of extraordinary. The
          flavors, the presentation, and <br />
          the ambiance all contributed to an unforgettable dining experience
          that I'll treasure. ”
        </p>
        <br />
        <p className="text-xl text-black text-center font-semibold">
          Leslie Alexander
        </p>
        <br />
        <p className="text-gray-500 text-lg text-center">CEO @ Demo</p>
      </section>

      {/**Blog Section */}

      <section className="min-h-screen bg-white">
        <div className="text-center py-20">
          <h1 className=" text-[#D4AF37] text-xl">READ OUR BLOG</h1>
          <br />
          <h1 className="text-[2.5rem] text-black font-serif">
            Latest News & Articles
          </h1>
        </div>

        <div
          className="flex justify-center flex-wrap gap-10"
          data-aos="fade-up"
        >
          <div className="bg-white">
            <img
              src="https://framerusercontent.com/images/xkhy6oagnjErDepoIxgmLofedQ.jpg?width=416&height=303"
              alt=""
              className="w-80 h-50 object-cover"
            />{" "}
            <br />
            <br />
            <p className="text-gray-500 text-lg">Aug 28, 2023</p>
            <h1 className=" text-black hover:underline text-2xl font-serif">
              <Link to="/blog">
                News & Lifestyle In <br />
                Six Cloud
              </Link>
            </h1>
          </div>
          <div className="bg-white">
            <img
              src="https://framerusercontent.com/images/OdACOp7DPC3uzrZ7UIY1Gov3I.png?width=832&height=718"
              alt=""
              className="w-80 h-50 object-cover"
            />{" "}
            <br />
            <br />
            <p className="text-gray-500 text-lg">Aug 28, 2023</p>
            <h1 className=" text-black hover:underline text-2xl font-serif">
              <Link to="/blog">
                News & Lifestyle In <br />
                Six Cloud
              </Link>
            </h1>
          </div>
          <div className="bg-white">
            <img
              src="https://framerusercontent.com/images/WkZJwmNEW5K48hg89ZQcE9cXBUE.png?width=832&height=644"
              alt=""
              className="w-80 h-50 object-cover"
            />{" "}
            <br />
            <br />
            <p className="text-gray-500 text-lg">Aug 28, 2023</p>
            <h1 className=" text-black hover:underline text-2xl font-serif">
              <Link to="/blog">
                News & Lifestyle In <br />
                Six Cloud
              </Link>
            </h1>
          </div>
        </div>
      </section>
      {/* Contact Section */}
      <section
        className="flex justify-evenly px-10  xl:py-0  lg:py-0  md:py-10 py-10 flex-wrap items-center mt-25 "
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

export default Home;

import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
function About() {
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
          src="https://plus.unsplash.com/premium_photo-1682800179180-fb326934d458?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1171"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>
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
        <div className=" mt-10 relative z-10 flex flex-col justify-center items-center h-full text-center text-white px-4">
          <h1
            className="text-5xl md:text-8xl tracking-wide text-white font-serif drop-shadow-lg"
            data-aos="fade-up"
          >
            About Us
          </h1>
        </div>
      </section>

      {/**About Section */}

      <section className="bg-[#FFF8E7] min-h-screen flex flex-wrap justify-around xl:p-30 lg:p-30 md:p-30  p-10 xl:gap-7  lg:gap-7  md:gap-7  gap-7">
        <div className="xl:flex-2 " data-aos="fade-up">
          <p className="text-[#D4AF37] text-xl">WELCOME TO SIX CLOUD</p>
          <br />
          <h1 className="text-black font-serif text-[2.5rem]">
            We Are The Best Host <br />
            For Your Comfort
          </h1>
          <br />
          <p className="text-gray-700 text-lg">
            With a new concept of space and freedom, we have redefined the idea
            of luxury, taking it to the highest level. Experience luxurious
            living in our thoughtfully designed rooms and suites. From plush
            bedding to modern amenities, each space is a haven of comfort and
            elegance.
          </p>
          <br />
          <p className="text-[#D4AF37] text-xl font-semibold">
            Reservation <br />
            +8 (123) 985 789
          </p>
        </div>
        <div className="flex-1" data-aos="zoom-in">
          <img
            src="https://plus.unsplash.com/premium_photo-1687960116497-0dc41e1808a2?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGhvdGVsfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600"
            alt=""
            className="w-60 h-80 object-cover mt-20"
          />
        </div>
        <div className="flex-1" data-aos="zoom-in">
          <img
            src="https://images.unsplash.com/photo-1549294413-26f195200c16?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8aG90ZWx8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600"
            alt=""
            className="w-60 h-80 object-cover"
          />
        </div>
      </section>
      {/**Amenities Section */}

      <section className="min-h-screen bg-[#FFF8E7] flex xl:gap-35  lg:gap-25  md:gap-35 gap-35 md:p-20 p-15 flex-wrap justify-around">
        <div data-aos="fade-up">
          <h1 className="text-[#D4AF37] text-xl">AMENITIES</h1>
          <br />
          <h1 className="text-black font-serif text-[2.5rem]">
            Make your vacation <br />
            unforgettable
          </h1>
          <p className="text-gray-700 text-lg">
            Our 24/7 support ensures that assistance is just a call away
          </p>
        </div>
        <div>
          <span
            className="material-icons  text-[#D4AF37] "
            style={{ fontSize: "50px" }}
          >
            wifi
          </span>
          <br />
          <h1 className="text-2xl font-serif text-black">
            Premium <br />
            tour guides
          </h1>
        </div>
        <div>
          <span
            className="material-icons  text-[#D4AF37] "
            style={{ fontSize: "50px" }}
          >
            pool
          </span>
          <br />
          <h1 className="text-2xl font-serif text-black">
            Diving <br />
            experience
          </h1>
        </div>
        <div>
          <span
            className="material-icons  text-[#D4AF37] "
            style={{ fontSize: "50px" }}
          >
            room_service
          </span>
          <br />
          <h1 className="text-2xl font-serif text-black">
            Online
            <br />
            booking
          </h1>
        </div>
        <div>
          <span
            className="material-icons  text-[#D4AF37] "
            style={{ fontSize: "50px" }}
          >
            time_to_leave
          </span>
          <br />
          <h1 className="text-2xl font-serif text-black">
            Vehicle
            <br />
            service
          </h1>
        </div>
        <div>
          <span
            className="material-icons  text-[#D4AF37] "
            style={{ fontSize: "50px" }}
          >
            restaurant
          </span>
          <br />
          <h1 className="text-2xl font-serif text-black">
            Delicious
            <br />
            tours
          </h1>
        </div>
        <div>
          <span
            className="material-icons  text-[#D4AF37] "
            style={{ fontSize: "50px" }}
          >
            home
          </span>
          <br />
          <h1 className="text-2xl font-serif text-black">
            Medical <br />
            insurance
          </h1>
        </div>
      </section>
      <div className="relative">
        <img
          src="https://framerusercontent.com/images/vN0EaU2APbQGR0Z2HZQ9ef06o.png?scale-down-to=2048&width=2400&height=816"
          alt=""
          className="w-full h-100 object-cover brightness-40"
        />
        <div
          className="absolute xl:top-25 lg:top-25  md:top-25  top-25 xl:left-100  lg:left-60  md:left-40  left-12 text-center"
          data-aos="fade-up"
        >
          <h1 className="text-[#D4AF37] text-xl">AMENITIES</h1>
          <br />
          <h1 className="text-white font-serif xl:text-[2.5rem] lg:text-[2.5rem] md:text-[2.5rem] text-[1.5rem]">
            The Best Summer Vacation <br />
            Tours For Your Family
          </h1>
          <br />
          <button className="bg-[#D4AF37] text-white px-8 py-4 cursor-pointer hover:bg-[#8c6e0c] transition-all ease-in-out duration-300">
            <Link to="/pricing">Our Package</Link>
          </button>
        </div>
      </div>

      {/**Services Section */}
      <section className="gap-25 py-30 px-15 bg-[#FFF8E7] min-h-screen flex flex-wrap justify-around">
        <div data-aos="fade-up">
          <h1 className="text-black font-serif text-[2.5rem]">
            We Offer All Types <br />
            Of Travel Services
          </h1>
          <br />
          <details className="text-lg text-gray-800 ">
            With a new concept of space and freedom, we <br />
            have redefined the idea of luxury, taking it to the <br />
            highest level.
            <summary className="text-black text-xl font-semibold">
              How can i make bookings?
            </summary>
          </details>
          <br />
          <hr />
          <br />
          <details className="text-lg text-gray-800 ">
            With a new concept of space and freedom, we <br />
            have redefined the idea of luxury, taking it to the <br />
            highest level.
            <summary className="text-black text-xl font-semibold">
              What is the check-in and check-out policy?
            </summary>
          </details>
          <br />
          <hr />
          <br />
          <details className="text-lg text-gray-800 ">
            With a new concept of space and freedom, we <br />
            have redefined the idea of luxury, taking it to the <br />
            highest level.
            <summary className="text-black text-xl font-semibold">
              Do you have cancellation policy?
            </summary>
          </details>
        </div>
        <div className="relative" data-aos="fade-down">
          <img
            src="https://framerusercontent.com/images/icmVVYTBZsFcWRkxrf5TLWMzFlA.png?scale-down-to=1024&width=1002&height=1232"
            alt=""
            className="w-100 h-110"
          />
          <div className="bg-[#D4AF37] w-40 h-30 p-5 absolute top-60 xl:-left-30 lg:-left-30 md:-left-30 -left-15">
            <p className="text-white text-lg">People</p>
            <h1 className="text-white text-3xl font-serif">120+</h1>
            <p className="text-white text-lg">Hotel Staffs</p>
          </div>
          <div className="bg-white w-40 h-30 p-5 absolute top-60 xl:left-15 lg:left-15 md:left-15 left-20">
            <p className="text-[#D4AF37] text-lg">Word offices</p>
            <h1 className="text-black text-3xl font-serif">16+</h1>
            <p className="text-gray-800 text-lg">Chain Hotels</p>
          </div>
        </div>
      </section>

      {/**Prof Section */}

      <section className="bg-white min-h-screen">
        <div className="xl:px-30 lg:px-5 md:px-30  px-12 py-15">
          <h1 className="text-[#D4AF37] text-xl">PROFESSIONALS</h1>
          <br />
          <h1 className="text-black text-[2.5rem] font-serif">Meet The Team</h1>
        </div>

        <div
          className="flex flex-wrap justify-center gap-15"
          data-aos="fade-up"
        >
          <div className="border border-gray-300 p-2">
            <img
              src="https://framerusercontent.com/images/biWPNs9rDlShw0KVzXGdkihUUqE.png?width=832&height=800"
              alt=""
              className="w-70 h-70 object-cover"
            />
            <br />
            <h1 className="text-2xl font-serif text-black text-center">
              Kimberly Hansen
            </h1>
            <p className="text-lg text-gray-700 text-center">Junior Manager</p>
          </div>
          <div className="border border-gray-300 p-2">
            <img
              src="https://framerusercontent.com/images/r4WlRgzlT9rnk4SPzsDgVnJm0.png?width=832&height=800"
              alt=""
              className="w-70 h-70 object-cover"
            />
            <br />
            <h1 className="text-2xl font-serif text-black text-center">
              Kimberly Hansen
            </h1>
            <p className="text-lg text-gray-700 text-center">
              Customer Relationship Manager
            </p>
          </div>
          <div className="border border-gray-300 p-2">
            <img
              src="https://framerusercontent.com/images/wvg0MhtEH2gWNCMp9ocmHCG8M.png?width=832&height=800"
              alt=""
              className="w-70 h-70 object-cover"
            />
            <br />
            <h1 className="text-2xl font-serif text-black text-center">
              Kimberly Hansen
            </h1>
            <p className="text-lg text-gray-700 text-center">Junior Manager</p>
          </div>
        </div>
      </section>
      {/**Testimonial Section */}

      <section className=" min-h-screen bg-[#E5E4E4] py-30 mt-30">
        <div className="flex justify-center" data-aos="fade-up">
          <img
            src="https://framerusercontent.com/images/z0Ri8m3FOc4CQSMgN7b9zCmkvg.png?width=200&height=200"
            alt=""
            className="w-50 h-50 rounded-full"
          />
        </div>
        <br />
        <p className="text-2xl text-black font-instruSerif text-center">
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

export default About;

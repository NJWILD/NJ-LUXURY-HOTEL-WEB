import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
function Blog() {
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
          src="https://images.unsplash.com/photo-1615460549969-36fa19521a4f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1074"
          alt=""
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
              {" "}
              <Link to="/">Home</Link>
            </div>
            <div className="cursor-pointer hover:text-[#D4AF37]">
              {" "}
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
            className="text-[3.2rem] md:text-8xl tracking-wide text-white font-serif drop-shadow-lg"
            data-aos="fade-up"
          >
            Latest News In Six Cloud
          </h1>
        </div>
      </section>
      {/**Blog Section */}

      <section className="min-h-screen  bg-white flex flex-wrap justify-around mt-30">
        <div className="flex flex-col">
          <div className="bg-stone-50  md:w-2xl w-85" data-aos="slide-up">
            <img
              src="https://images.unsplash.com/photo-1484446991649-77f7fbd73f1f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170"
              alt=""
              className="w-full h-75 object-cover"
            />
            <br />
            <br />
            <span className="text-white font-bold font-monteCarlo text-3xl relative bottom-15 left-10 bg-[#DEB887] p-5 rounded-2xl">
              15 Jan
            </span>
            <h1 className="text-2xl text-gray-800 font-bold font-montserratAlt ml-5">
              Viewing The Ambience Of Six Cloud
            </h1>
            <br />
            <p className="text-lg text-gray-800 font-extralight ml-5">
              That dominion stars lights dominion divide years for fourth have
              don't stars is that he <br />
              earth it first without heaven in place seed it second morning
              saying.
            </p>
            <br />
            <label className="text-gray-500 text-md ml-5">
              Travel, Lifestyle | 3 Comments
            </label>
          </div>
          <br />
          <br />
          <div className="bg-stone-50  md:w-2xl w-85" data-aos="slide-up">
            <img
              src="https://framerusercontent.com/images/4tzlWptSciUOeBavTg7hs5H94.png?scale-down-to=1024&width=1296&height=914"
              alt=""
              className="w-full h-75 object-cover"
            />
            <br />
            <br />
            <span className="text-white font-bold font-monteCarlo text-3xl relative bottom-15 left-10 bg-[#DEB887] p-5 rounded-2xl">
              15 Jan
            </span>
            <h1 className="text-2xl text-gray-800 font-bold font-montserratAlt ml-5">
              Quick View Of Our Restaurant
            </h1>
            <br />
            <p className="text-lg text-gray-800 font-extralight ml-5">
              That dominion stars lights dominion divide years for fourth have
              don't stars is that he <br />
              earth it first without heaven in place seed it second morning
              saying.
            </p>
            <br />
            <label className="text-gray-500 text-md ml-5">
              Travel, Lifestyle | 3 Comments
            </label>
          </div>
          <div className="bg-stone-50  md:w-2xl w-85 mt-8" data-aos="flip-up">
            <img
              src="https://framerusercontent.com/images/9yAZ0jW20vDB8yJdCO4dwoBto.png?scale-down-to=1024&width=1296&height=914"
              alt=""
              className="w-full h-75 object-cover"
            />
            <br />
            <br />
            <span className="text-white font-bold font-monteCarlo text-3xl relative bottom-15 left-10 bg-[#DEB887] p-5 rounded-2xl">
              15 Jan
            </span>
            <h1 className="text-2xl text-gray-800 font-bold font-montserratAlt ml-5">
              Health & Fitness Matters
            </h1>
            <br />
            <p className="text-lg text-gray-800 font-extralight ml-5">
              That dominion stars lights dominion divide years for fourth have
              don't stars is that he <br />
              earth it first without heaven in place seed it second morning
              saying.
            </p>
            <br />
            <label className="text-gray-500 text-md ml-5">
              Travel, Lifestyle | 3 Comments
            </label>
          </div>
          <div className="bg-stone-50  md:w-2xl w-85 mt-8" data-aos="fade-up">
            <img
              src="https://framerusercontent.com/images/NbygMc9mqZbSyjpiI1Wu2wGRCqk.png?scale-down-to=1024&width=1296&height=914"
              alt=""
              className="w-full h-75 object-cover"
            />
            <br />
            <br />
            <span className="text-white font-bold font-monteCarlo text-3xl relative bottom-15 left-10 bg-[#DEB887] p-5 rounded-2xl">
              15 Jan
            </span>
            <h1 className="text-2xl text-gray-800 font-bold font-montserratAlt ml-5">
              Spa & Relaxion
            </h1>
            <br />
            <p className="text-lg text-gray-800 font-extralight ml-5">
              That dominion stars lights dominion divide years for fourth have
              don't stars is that he <br />
              earth it first without heaven in place seed it second morning
              saying.
            </p>
            <br />
            <label className="text-gray-500 text-md ml-5">
              Travel, Lifestyle | 3 Comments
            </label>
          </div>
          <div className="bg-stone-50  md:w-2xl w-85 mt-8" data-aos="slide-up">
            <img
              src="https://images.unsplash.com/photo-1519748771451-a94c596fad67?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170"
              alt=""
              className="w-full h-75 object-cover"
            />
            <br />
            <br />
            <span className="text-white font-bold font-monteCarlo text-3xl relative bottom-15 left-10 bg-[#DEB887] p-5 rounded-2xl">
              15 Jan
            </span>
            <h1 className="text-2xl text-gray-800 font-bold font-montserratAlt ml-5">
              Client Reading Some Magazine
            </h1>
            <br />
            <p className="text-lg text-gray-800 font-extralight ml-5">
              That dominion stars lights dominion divide years for fourth have
              don't stars is that he <br />
              earth it first without heaven in place seed it second morning
              saying.
            </p>
            <br />
            <label className="text-gray-500 text-md ml-5">
              Travel, Lifestyle | 3 Comments
            </label>
          </div>
        </div>

        <div className="flex flex-col">
          <div
            className="bg-stone-50 p-5 mt-7 md:w-full w-85"
            data-aos="slide-up"
          >
            <div className="relative">
              <input
                type="search"
                className="border border-[#DEB887] outline-0  w-70 h-13"
                placeholder="  Search Keyword"
              />
            </div>
            <button
              className="p-10 px-26 py-3 border border-[#DEB887] mt-3 font-montserratAlt 
            text-[#DEB887] hover:bg-[#DEB887] hover:text-white cursor-pointer transition-all ease-in-out duration-300"
            >
              SEARCH
            </button>
          </div>
          <div
            className="bg-stone-50 p-8 mt-9 md:w-full w-85"
            data-aos="fade-up"
          >
            <h1 className="text-xl text-gray-800">Category</h1>
            <br />
            <p className="text-lg text-gray-500 cursor-pointer transition-all ease-in-out duration-300 hover:text-[#DEB887] mt-4">
              Resaurant food (37)
            </p>
            <br />
            <p className="text-lg text-gray-500 cursor-pointer transition-all ease-in-out duration-300  hover:text-[#DEB887]">
              Travel news (10)
            </p>
            <br />
            <p className="text-lg text-gray-500 cursor-pointer transition-all ease-in-out duration-300  hover:text-[#DEB887]">
              Modern technology (03)
            </p>
            <br />
            <p className="text-lg text-gray-500 cursor-pointer transition-all ease-in-out duration-300  hover:text-[#DEB887]">
              Product (11)
            </p>
            <br />
            <p className="text-lg text-gray-500 cursor-pointer transition-all ease-in-out duration-300  hover:text-[#DEB887]">
              {" "}
              Inspiration (21)
            </p>
            <br />
            <p className="text-lg text-gray-500 cursor-pointer transition-all ease-in-out duration-300  hover:text-[#DEB887]">
              Health Care (20)
            </p>
          </div>
          <div
            className="bg-stone-50 mt-8 p-5 md:w-full w-85"
            data-aos="slide-up"
          >
            <h1 className="text-xl text-gray-800">Recent Post</h1>
            <div className="mt-12 flex">
              <img
                src="https://preview.colorlib.com/theme/menztailor/assets/img/post/post_1.png"
                alt="post-1.png"
                className="w-20 object-cover"
              />
              <p className="text-lg text-gray-800 relative left-5">
                From life was you fish...
              </p>
              <p className="text-md text-gray-500 md:relative top-8 right-40">
                2 days ago
              </p>
            </div>
            <div className="mt-4 flex">
              <img
                src="https://preview.colorlib.com/theme/menztailor/assets/img/post/post_2.png"
                alt="post-2.png"
                className="w-20 object-cover"
              />
              <p className="text-lg text-gray-800 relative left-5">
                The Amazing Hubble
              </p>
              <p className="text-md text-gray-500 md:relative top-8 right-36">
                2 Hours ago
              </p>
            </div>
            <div className="mt-4 flex">
              <img
                src="https://preview.colorlib.com/theme/menztailor/assets/img/post/post_3.png"
                alt="post-3.png"
                className="w-20 object-cover"
              />
              <p className="text-lg text-gray-800 relative left-5">
                Astronomy Or Astrology
              </p>
              <p className="text-md text-gray-500 md:relative top-8 right-43">
                3 Hours ago
              </p>
            </div>
            <div className="mt-4 flex">
              <img
                src="https://preview.colorlib.com/theme/menztailor/assets/img/post/post_4.png"
                alt="post-4.png"
                className="w-20 object-cover"
              />
              <p className="text-lg text-gray-800 relative left-5">
                Asteroids telescope
              </p>
              <p className="text-md text-gray-500 md:relative top-8 right-33">
                1 Hour ago
              </p>
            </div>
          </div>
          <div
            className="bg-stone-50 mt-8 p-4 md:w-full w-85"
            data-aos="fade-up"
          >
            <h1 className="text-xl text-gray-800">Tag Clouds</h1>
            <div className="mt-5 ml-5 mb-5">
              <button className="p-1 px-1 py-1 border">Project</button>
              <button className="p-1 px-1 py-1 border ml-2">Love</button>
              <button className="p-1 px-1 py-1 border ml-2">Technology</button>
              <br />
              <button className="p-1 px-1 py-1 border mt-2">Travel</button>
              <button className="p-1 px-1 py-1 border r mt-2 ml-2">
                Restaurant
              </button>
              <button className="p-1 px-1 py-1 border  mt-2 ml-2">
                Lifestyle
              </button>
              <br />
              <button className="p-1 px-1 py-1 border  mt-2">Design</button>
              <button className="p-1 px-1 py-1 border mt-2 ml-2">
                Illustration
              </button>
            </div>
          </div>
          <div
            className="bg-stone-50 mt-8 p-4 md:w-full w-85"
            data-aos="zoom-in"
          >
            <h1 className="text-xl text-gray-800">Instagram Feeds</h1>
            <div className="mt-5 flex justify-evenly">
              <img
                src="https://preview.colorlib.com/theme/menztailor/assets/img/post/post_6.png"
                alt="post-6.png"
                className="md:w-20 w-15 object-cover"
              />{" "}
              <img
                src="https://preview.colorlib.com/theme/menztailor/assets/img/post/post_8.png"
                alt="post-7.png"
                className="md:w-20 w-15 object-cover"
              />{" "}
              <img
                src="https://preview.colorlib.com/theme/menztailor/assets/img/post/post_9.png"
                alt="post-8.png"
                className="md:w-20 w-15 object-cover"
              />{" "}
              <img
                src="https://preview.colorlib.com/theme/menztailor/assets/img/post/post_5.png"
                alt="post-9.png"
                className="md:w-20 w-15 object-cover"
              />
            </div>
          </div>
          <div
            className="bg-stone-50 p-8 mt-8 md:w-full w-85"
            data-aos="fade-in"
          >
            <h1 className="text-gray-800 text-xl">Newsletter</h1>
            <br />
            <div className="relative">
              <input
                type="search"
                className="border border-[#DEB887] outline-0  w-70 h-13"
                placeholder=" Enter Email"
              />
            </div>
            <button
              className="p-10 px-23 py-3 border border-[#DEB887] mt-3 font-montserratAlt 
            text-[#DEB887] hover:bg-[#DEB887] hover:text-white cursor-pointer transition-all ease-in-out duration-300"
            >
              SUBSCRIBE
            </button>
          </div>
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
export default Blog;

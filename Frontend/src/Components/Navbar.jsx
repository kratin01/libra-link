import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";

//React Icons
import { FaBarsStaggered, FaBlog, FaXmark } from "react-icons/fa6";
import { AuthContext } from "../contects/Authprovider";

const Navbar = () => {
  const [isMenuOpen, setMenuOpen] = useState(false);
  const [isSticky, setSticky] = useState(false);

  const {user} = useContext(AuthContext)

  //Toggle Menu
  const toggleMenu = () => {
    setMenuOpen(!isMenuOpen); //basically if isMenuOpen is true, set it to false and vice versa
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setSticky(true);
      } else {
        setSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    // Cleanup function
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  //Nav Items

  const navItems = [
    { link: "Home", path: "/" },
    { link: "Shop", path: "/shop" },
    { link: "Reading list", path: "/shop?saved=1" },
    { link: "About", path: "/about" },
    { link: user ? "Dashboard" : "Sign in", path: user ? "/admin/dashboard" : "/login" },
  ];

  return (
    <header className=" w-full bg-white z-50 fixed top-0 left-0 right-0 transition-all ease-in duration-300">
      <nav
        className={` py-4 lg:px-24 px-4 ${
          isSticky ? " sticky top-0 right-0 left-0 bg-blue-200" : ""
        }`}
      >
        <div className=" flex justify-between items-center gap-8 text-base">
          {/* Insert Logo */}
          <Link
            to="/"
            className=" text-2xl font-bold text-blue-700 flex items-center"
          >
            <FaBlog className=" inline-block" /> LibraLink
          </Link>

          {/* Nav Items */}
          <ul className=" md:flex gap-5 lg:gap-10 hidden">
            {navItems.map(({ link, path }) => (
              <Link
                key={path}
                to={path}
                className=" block text-base text-black uppercase cursor-pointer hover:text-blue-700"
              >
                {link}
              </Link>
            ))}
          </ul>

          {/* Button for md and sm devices */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              aria-expanded={isMenuOpen}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              className="text-black focus:outline-none"
            >
              {isMenuOpen ? (
                <FaXmark className=" h-5 w-5 text-black" />
              ) : (
                <FaBarsStaggered className=" h-5 w-5 text-black" />
              )}
            </button>
          </div>
        </div>

        {/* navItems for md and sm devices */}

        <div
          className={` md:hidden space-y-4 px-4 mt-16 py-7 bg-blue-700 ${
            isMenuOpen ? " block fixed top-0 right-0 left-0" : " hidden"
          } `}
        >
          {navItems.map(({ link, path }) => (
            <Link
              key={path}
              to={path}
              onClick={() => setMenuOpen(false)}
              className=" block text-base text-white uppercase cursor-pointer "
            >
              {link}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;

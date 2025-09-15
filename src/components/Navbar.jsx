import { MenuIcon, XIcon, ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { navLinks } from "../data/navLinks";

export default function Navbar() {
  const [openMobileMenu, setOpenMobileMenu] = useState(false);
  const [openProductPanel, setOpenProductPanel] = useState(false); // desktop dropdown
  const [openMobileProduct, setOpenMobileProduct] = useState(false); // mobile accordion
  const pathname = useLocation().pathname;

  useEffect(() => {
    if (openMobileMenu) {
      document.body.classList.add("max-md:overflow-hidden");
    } else {
      document.body.classList.remove("max-md:overflow-hidden");
    }
  }, [openMobileMenu]);

  return (
    <nav className="relative z-[100]">
      {/* Top navbar */}
      <div className="flex items-center justify-between fixed top-0 w-full px-6 md:px-16 lg:px-24 xl:px-32 py-4 shadow-sm bg-white z-100">
        <Link to="/">
          <h1 className="font-semibold text-2xl text-indigo-600">DATAGETS</h1>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden items-center md:gap-8 lg:gap-9 font-medium md:flex lg:pl-20 relative">
          {navLinks.map((link) =>
            link.name === "Product" ? (
              <div
                key={link.name}
                className="relative"
                onMouseEnter={() => setOpenProductPanel(true)}
                onMouseLeave={() => setOpenProductPanel(false)}
              >
                <button
                  onClick={() => setOpenProductPanel((prev) => !prev)}
                  className="hover:text-indigo-600"
                >
                  {link.name}
                </button>

                {/* Desktop dropdown */}
                <div
                  className={`fixed left-0 w-screen z-[-1] bg-white/90 shadow-lg transition-all duration-300 ease-in-out
                  ${openProductPanel ? "opacity-100 translate-y-0 visible" : "opacity-0 -translate-y-4 invisible"}`}
                >
                  <div className="flex flex-col md:flex-row justify-center gap-8 p-8 max-w-6xl mx-auto">
                    <Link
                      to="/product/personalization"
                      className="group hover:bg-indigo-600 hover:text-white px-6 py-4 rounded-lg transition w-full md:w-1/2"
                    >
                      <h2 className="font-semibold text-lg text-indigo-600 group-hover:text-white">
                        Personalization Engine
                      </h2>
                      <p className="text-sm">
                        Real time and historical behavior analysis to deliver hyper personalized messaging and product suggestions across channels.
                      </p>
                    </Link>
                    <Link
                      to="/product/crm"
                      className="group hover:bg-indigo-600 hover:text-white px-6 py-4 rounded-lg transition w-full md:w-1/2"
                    >
                      <h2 className="font-semibold text-lg text-indigo-600 group-hover:text-white">
                        CRM 2.0 With agentic AI
                      </h2>
                      <p className="text-sm">
                        AI assisted customer lifecycle management that predicts churn, personalizes outreach, and boosts engagement autonomously.
                      </p>
                    </Link>
                  </div>
                </div>
              </div>
            ) : (
              <NavLink key={link.name} to={link.href} className="hover:text-indigo-600">
                {link.name}
              </NavLink>
            )
          )}
        </div>

        {/* Mobile Menu */}
        <div
          className={`fixed inset-0 w-1/2 flex flex-col items-center justify-center gap-6 text-lg font-medium bg-white/97 md:hidden transition duration-300 ${
            openMobileMenu ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {navLinks.map((link) =>
            link.name === "Product" ? (
              <div key={link.name} className=" px-6">
                <button
                  onClick={() => setOpenMobileProduct((prev) => !prev)}
                  className="flex items-center  py-2 "
                >
                  <span>Product</span>
                  <ChevronDown
                    className={`transition-transform ${
                      openMobileProduct ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Mobile sub-links */}
                {openMobileProduct && (
                  <div className=" mt-2 flex flex-col gap-2">
                    <NavLink
                      to="/product/personalization"
                      onClick={() => setOpenMobileMenu(false)}
                      className="text-indigo-600 hover:text-indigo-700"
                    >
                      Personalization Engine
                    </NavLink>
                    <NavLink
                      to="/product/crm"
                      onClick={() => setOpenMobileMenu(false)}
                      className="text-indigo-600 hover:text-indigo-700"
                    >
                      CRM 2.0 With agentic AI
                    </NavLink>
                  </div>
                )}
              </div>
            ) : (
              <NavLink
                key={link.name}
                to={link.href}
                onClick={() => setOpenMobileMenu(false)}
              >
                {link.name}
              </NavLink>
            )
          )}

          <button className="hover:bg-indigo-700 transition px-4 py-2 bg-indigo-600 text-white rounded-md">
            Sign in
          </button>
          <button
            className="aspect-square size-10 p-1 items-center justify-center bg-indigo-600 hover:bg-indigo-700 transition text-white rounded-md flex"
            onClick={() => setOpenMobileMenu(false)}
          >
            <XIcon />
          </button>
        </div>

        {/* Right buttons */}
        <div className="flex items-center gap-4">
          <button className="hidden md:block hover:bg-indigo-700 transition px-4 py-2 bg-indigo-600 text-white rounded-md">
            Sign in
          </button>

          <button
            onClick={() => setOpenMobileMenu(!openMobileMenu)}
            className="md:hidden"
          >
            <MenuIcon size={26} className="active:scale-90 transition" />
          </button>
        </div>
      </div>
    </nav>
  );
}

import React from "react";

const Navbar = () => {
  return (
    <div className="navbar sticky top-0 z-50 bg-base-100/80 backdrop-blur-md shadow-md px-4 lg:px-10 max-w-7xl mx-auto">
      
      {/* LEFT */}
      <div className="navbar-start">
        {/* Mobile Menu */}
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
            </svg>
          </div>

          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 p-3 shadow-lg bg-base-100 rounded-box w-56 z-[1]"
          >
            <li><a className="hover:text-primary">Home</a></li>
            <li>
              <details>
                <summary>Services</summary>
                <ul className="p-2">
                  <li><a>AI Chatbots</a></li>
                  <li><a>Automation Systems</a></li>
                  <li><a>Lead Generation</a></li>
                </ul>
              </details>
            </li>
            <li><a>Portfolio</a></li>
            <li><a>About</a></li>
          </ul>
        </div>

        {/* LOGO */}
        <a className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
          GrowViaAI
        </a>
      </div>

      {/* CENTER */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 text-[15px] font-medium">
          <li><a className="hover:text-primary transition">Home</a></li>

          <li>
            <details>
              <summary className="hover:text-primary transition">Services</summary>
              <ul className="p-2 bg-base-100 rounded-box w-44 shadow-lg">
                <li><a>AI Chatbots</a></li>
                <li><a>Automation</a></li>
                <li><a>CRM Integration</a></li>
              </ul>
            </details>
          </li>

          <li><a className="hover:text-primary transition">Portfolio</a></li>
          <li><a className="hover:text-primary transition">About</a></li>
        </ul>
      </div>

      {/* RIGHT */}
      <div className="navbar-end">
        <a className="btn border-none text-white bg-gradient-to-r from-blue-500 to-purple-600 hover:scale-105 transition-transform duration-200 shadow-md">
          Contact Us
        </a>
      </div>
    </div>
  );
};

export default Navbar;
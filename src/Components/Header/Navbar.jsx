
import React from "react";
import { Link } from "react-router";

const Navbar = () => {
  const links = (
    <>
      <Link to='/'>
      <li>
        <a className="font-medium text-black transition hover:bg-amber-600/10 hover:text-amber-600">
          Home
        </a>
      </li>
      </Link>
      <Link to='/list-book'>
      <li>
        <a className="font-medium text-black transition hover:bg-amber-600/10 hover:text-amber-600">
          Listed Books
        </a>
      </li>
      </Link>
      <Link to='/pages-to-read'>
      <li>
        <a className="font-medium text-black transition hover:bg-amber-600/10 hover:text-amber-600">
          Pages to Read
        </a>
      </li>
      </Link>
    </>
  );

  return (
    <div className=" px-4 py-4">
      <div className="navbar mx-auto max-w-7xl">
        
        {/* Logo + Mobile Menu */}
        <div className="navbar-start">
          <div className="dropdown">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost lg:hidden"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </div>

            <ul
              tabIndex={-1}
              className="menu menu-sm dropdown-content z-50 mt-3 w-56 rounded-2xl bg-white p-3 shadow-xl"
            >
              {links}
            </ul>
          </div>

          <a className=" text-2xl font-bold tracking-tight hover:bg-transparent">
            <span className="text-gray-900">Book</span>
            <span className="text-amber-600">Vibe</span>
          </a>
        </div>

        {/* Desktop Menu */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal gap-2 px-1">
            {links}
          </ul>
        </div>

        {/* Buttons */}
        <div className="navbar-end">
          <div className="flex items-center gap-2">
            <button className="hidden cursor-pointer rounded-xl border border-gray-200 bg-white px-5 py-2.5 font-semibold text-gray-700 transition hover:border-amber-600 hover:text-amber-600 sm:block">
              Sign In
            </button>

            <button className="rounded-xl cursor-pointer bg-amber-600 px-5 py-2.5 font-semibold text-white shadow-md shadow-amber-600/20 transition hover:bg-amber-700 hover:shadow-lg">
              Sign Up
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Navbar;


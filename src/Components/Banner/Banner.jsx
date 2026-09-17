import React from "react";
import banner from "../../assets/bbook.png";

const Banner = () => {
  return (
    <section className="w-full bg-black/5 px-6 py-10 md:px-12 lg:px-20 rounded-2xl">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between overflow-hidden rounded-3xl px-8 py-12 md:flex-row md:px-14 lg:px-20">
        
        <div className="w-full md:w-1/2">
          <div className="max-w-xl">
            <span className="mb-4 inline-block rounded-full bg-amber-600/10 px-4 py-2 text-sm font-semibold text-amber-700">
              📚 Discover Your Next Read
            </span>

            <h1 className="text-2xl font-bold leading-tight text-gray-900 md:text-3xl lg:text-4xl">
              Books to freshen up
              <br />
              your <span className="text-amber-600">bookshelf</span>
            </h1>

            <p className="mt-5 max-w-md text-base leading-7 text-gray-600 md:text-sm">
              Explore inspiring stories, timeless classics, and exciting new
              reads carefully selected for every kind of reader.
            </p>

            <button className="mt-7 rounded-xl cursor-pointer bg-amber-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-amber-600/20 transition duration-300 hover:-translate-y-1 hover:bg-amber-700 hover:shadow-xl">
              View the List →
            </button>
          </div>
        </div>

        <div className="mt-10 flex w-full justify-center md:mt-0 md:w-1/2 md:justify-end">
          <div className="relative">
            <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full bg-amber-600/10 blur-2xl" />

            <img
              className="relative w-64 object-contain drop-shadow-2xl transition duration-500 hover:scale-105 md:w-80 lg:w-96"
              src={banner}
              alt="Books"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default Banner;


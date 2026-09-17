import React, { use } from "react";
import { Link } from "react-router";

const Book = ({ bookPromise }) => {
  const data = use(bookPromise);

  return (
    <div className="mx-auto mb-12 max-w-6xl px-4">
      <h2 className="mb-10 text-center text-3xl font-bold text-gray-900">
        Featured Books
      </h2>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {data.map((book) => (
          <div
            key={book.bookId}
            className="group overflow-hidden rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
          >
            {/* Book Image */}
            <div className="flex h-64 items-center justify-center overflow-hidden rounded-xl bg-gray-50">
              <img
                src={book.image}
                alt={book.bookName}
                className="h-full w-full object-contain p-5 transition duration-500 group-hover:scale-105"
              />
            </div>

            {/* Book Information */}
            <div className="pt-5">
              {/* Tags */}
              <div className="mb-3 flex flex-wrap gap-2">
                {book.tags?.map((tag, index) => (
                  <span
                    key={index}
                    className="rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Book Name */}
              <h1 className="line-clamp-1 text-xl font-bold text-gray-900">
                {book.bookName}
              </h1>

              {/* Author */}
              <p className="mt-1 text-sm text-gray-500">
                By:{" "}
                <span className="font-medium text-gray-700">
                  {book.author}
                </span>
              </p>
            </div>

            {/* Dotted Divider */}
            <hr className="my-5 border-t-2 border-dotted border-gray-200" />

            {/* Category + Rating */}
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-gray-400">
                {book.category}
              </span>

              <span className="text-sm font-semibold text-gray-700">
                ⭐ {book.rating}
              </span>
            </div>

            {/* Button */}
            <Link to={`/booksDetails/${book.bookId}`}>
            <button className="mt-5 w-full cursor-pointer rounded-xl bg-amber-600 py-3 font-semibold text-white transition duration-300 hover:bg-amber-700 hover:shadow-lg hover:shadow-amber-600/20">
              View Details
            </button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Book;
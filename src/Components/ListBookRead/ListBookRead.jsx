import React, { useEffect, useState } from "react";

const ListBookRead = () => {
  const [activeTab, setActiveTab] = useState("read");
  const [readBooks, setReadBooks] = useState([]);
  const [wishlistBooks, setWishlistBooks] = useState([]);

  useEffect(() => {
    const storedReadBooks =
      JSON.parse(localStorage.getItem("readBooks")) || [];

    const storedWishlistBooks =
      JSON.parse(localStorage.getItem("wishlistBooks")) || [];

    setReadBooks(storedReadBooks);
    setWishlistBooks(storedWishlistBooks);
  }, []);

  const books = activeTab === "read" ? readBooks : wishlistBooks;

  return (
    <section className="mx-auto max-w-6xl px-4 py-5 text-black">

      {/* Tabs */}
      <div className="flex border-b border-gray-300">

        {/* Read Books */}
        <button
          onClick={() => setActiveTab("read")}
          className={`relative cursor-pointer px-6 py-3 font-medium ${
            activeTab === "read"
              ? "text-purple-400"
              : "text-gray-500"
          }`}
        >
          Read Books

          {activeTab === "read" && (
            <span className="absolute bottom-[-1px] left-0 h-1 w-full rounded-t-md bg-purple-200"></span>
          )}
        </button>

        {/* Wishlist */}
        <button
          onClick={() => setActiveTab("wishlist")}
          className={`relative cursor-pointer px-6 py-3 font-medium ${
            activeTab === "wishlist"
              ? "text-purple-400"
              : "text-gray-500"
          }`}
        >
          Wishlist Book

          {activeTab === "wishlist" && (
            <span className="absolute bottom-[-1px] left-0 h-1 w-full rounded-t-md bg-purple-200"></span>
          )}
        </button>
      </div>

      {/* Books */}
      <div className="py-6">

        {books.length === 0 ? (
          <p className="text-gray-500">
            No books found.
          </p>
        ) : (
          <div className="space-y-5 ">

            {books.map((book) => (
              <div
                key={book.bookId}
                className="grid gap-6 rounded-2xl bg-gray-50 p-5 shadow-sm md:grid-cols-[180px_1fr] border border-black/20"
              >

                {/* Image */}
                <div className="flex h-[220px] items-center justify-center rounded-xl bg-white p-4">
                  <img
                    src={book.image}
                    alt={book.bookName}
                    className="h-full w-full object-contain"
                  />
                </div>

                {/* Book Information */}
                <div>

                  <span className="inline-block rounded-full bg-amber-600/10 px-4 py-2 text-sm font-semibold text-amber-700">
                    {book.category}
                  </span>

                  <h2 className="mt-3 text-2xl font-bold">
                    {book.bookName}
                  </h2>

                  <p className="mt-2 text-gray-500">
                    By{" "}
                    <span className="font-semibold text-gray-800">
                      {book.author}
                    </span>
                  </p>

                  <hr className="my-4 border-gray-300" />

                  {/* Review */}
                  <p className="leading-6 text-gray-600">
                    {book.review}
                  </p>

                  {/* Tags */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {book.tags?.map((tag, index) => (
                      <span
                        key={index}
                        className="rounded-full bg-amber-50 px-3 py-1 text-sm text-amber-700"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Information */}
                  <div className="mt-5 grid gap-2 sm:grid-cols-2">

                    <p>
                      <span className="text-gray-400">
                        Pages:
                      </span>{" "}
                      <span className="font-semibold">
                        {book.totalPages}
                      </span>
                    </p>

                    <p>
                      <span className="text-gray-400">
                        Publisher:
                      </span>{" "}
                      <span className="font-semibold">
                        {book.publisher}
                      </span>
                    </p>

                    <p>
                      <span className="text-gray-400">
                        Published:
                      </span>{" "}
                      <span className="font-semibold">
                        {book.yearOfPublishing}
                      </span>
                    </p>

                    <p>
                      <span className="text-gray-400">
                        Rating:
                      </span>{" "}
                      <span className="font-semibold">
                        ⭐ {book.rating}
                      </span>
                    </p>

                  </div>
                </div>
              </div>
            ))}

          </div>
        )}
      </div>
    </section>
  );
};

export default ListBookRead;


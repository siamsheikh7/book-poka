import React from "react";
import { useLoaderData, useNavigate, useParams } from "react-router";

const BooksDetails = () => {
  const { id } = useParams();
  const bookId = parseInt(id);
  const data = useLoaderData();
  const navigate = useNavigate();

  const singleBook = data.find((book) => book.bookId === bookId);

  const {
    image,
    bookName,
    author,
    publisher,
    review,
    tags,
    totalPages,
    category,
    yearOfPublishing,
    rating,
  } = singleBook;

  // Read button
  const handleRead = () => {
    const readBooks = JSON.parse(localStorage.getItem("readBooks")) || [];

    // Check if book already exists
    const alreadyRead = readBooks.find(
      (book) => book.bookId === singleBook.bookId
    );

    if (!alreadyRead) {
      readBooks.push(singleBook);

      localStorage.setItem("readBooks", JSON.stringify(readBooks));
    }

    // Go to Listed Books page
    navigate("/listed-books");
  };

  // Wishlist button
  const handleWishlist = () => {
    const wishlistBooks =
      JSON.parse(localStorage.getItem("wishlistBooks")) || [];

    const alreadyWishlist = wishlistBooks.find(
      (book) => book.bookId === singleBook.bookId
    );

    if (!alreadyWishlist) {
      wishlistBooks.push(singleBook);

      localStorage.setItem(
        "wishlistBooks",
        JSON.stringify(wishlistBooks)
      );
    }

    navigate("/listed-books");
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 text-gray-900">
      <div className="grid gap-10 rounded-3xl bg-gray-50 p-6 md:grid-cols-2 md:p-10 lg:p-12">

        {/* Book Image */}
        <div className="flex min-h-[500px] items-center justify-center rounded-2xl bg-white p-8 shadow-sm">
          <img
            src={image}
            alt={bookName}
            className="max-h-[450px] w-full object-contain drop-shadow-xl transition duration-500 hover:scale-105"
          />
        </div>

        {/* Book Details */}
        <div className="flex flex-col justify-center">

          {/* Category */}
          <span className="mb-4 w-fit rounded-full bg-amber-600/10 px-4 py-2 text-sm font-semibold text-amber-700">
            {category}
          </span>

          {/* Title */}
          <h1 className="text-2xl font-bold leading-tight text-gray-900 md:text-3xl">
            {bookName}
          </h1>

          {/* Author */}
          <p className="mt-3 text-base text-gray-500">
            By{" "}
            <span className="font-semibold text-gray-800">
              {author}
            </span>
          </p>

          <hr className="my-6 border-t-2 border-dotted border-gray-300" />

          {/* Review */}
          <div>
            <h2 className="mb-2 text-lg font-bold text-gray-900">
              Review
            </h2>

            <p className="text-sm leading-5 text-gray-600">
              {review}
            </p>
          </div>

          {/* Tags */}
          <div className="mt-5 flex justify-between">
            <h2 className="mb-3 text-lg font-bold text-gray-900">
              Tags
            </h2>

            <div className="flex flex-wrap gap-2">
              {tags?.map((tag, index) => (
                <span
                  key={index}
                  className="rounded-full bg-amber-50 px-4 py-2 text-sm font-medium text-amber-700"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          <hr className="my-6 border-t-2 border-dotted border-gray-300" />

          {/* Book Information */}
          <div className="gap-x-6 gap-y-4">
            <div className="flex gap-4 items-center">
              <p className="text-sm text-gray-400">
                Number of Pages:
              </p>
              <p className="font-semibold text-gray-800">
                {totalPages}
              </p>
            </div>

            <div className="flex gap-4 items-center">
              <p className="text-sm text-gray-400">
                Publisher:
              </p>
              <p className="font-semibold text-gray-800">
                {publisher}
              </p>
            </div>

            <div className="flex gap-4 items-center">
              <p className="text-sm text-gray-400">
                Year of Publishing:
              </p>
              <p className="font-semibold text-gray-800">
                {yearOfPublishing}
              </p>
            </div>

            <div className="flex gap-4 items-center">
              <p className="text-sm text-gray-400">
                Rating:
              </p>
              <p className="font-semibold text-gray-800">
                ⭐ {rating}
              </p>
            </div>
          </div>

          {/* Buttons */}
          <div className="mt-8 flex gap-3">

            <button
              onClick={handleRead}
              className="rounded-xl border-2 border-amber-600 px-6 py-2 font-semibold text-amber-600 transition duration-300 hover:bg-amber-600 hover:text-white"
            >
              Read
            </button>

            <button
              onClick={handleWishlist}
              className="rounded-xl bg-amber-600 px-7 py-3 font-semibold text-white shadow-md shadow-amber-600/20 transition duration-300 hover:bg-amber-700 hover:shadow-lg"
            >
              Wishlist
            </button>

          </div>
        </div>
      </div>
    </section>
  );
};

export default BooksDetails;


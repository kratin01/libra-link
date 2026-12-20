import { useState } from "react";
import { readingList, toggleBook } from "../readingList";
import { Link, useLoaderData } from "react-router-dom";
export default function SingleBook() {
  const book = useLoaderData();
  return <BookDetail key={book._id} book={book} />;
}

function BookDetail({ book }) {
  const [saved, setSaved] = useState(() => readingList().includes(book._id));
  const [error, setError] = useState(false);
  function toggle() {
    try {
      setSaved(toggleBook(book._id));
      setError(false);
    } catch { setError(true); }
  }
  return <main className="max-w-4xl mx-auto py-32 px-6">
    <Link className="text-blue-700" to="/shop">← All books</Link>
    <article className="mt-8 grid sm:grid-cols-[35%_1fr] items-center gap-10">
      <img className="mx-auto rounded-lg max-h-96" src={book.imageURL} alt=""/>
      <div><p className="text-teal-700">{book.category}</p>
      <h1 className="text-4xl font-serif my-4">{book.bookTitle}</h1>
      <h2 className="font-medium text-lg">{book.authorName}</h2>
      <p className="mt-6 text-gray-600 leading-7">{book.bookDescription}</p>
      <button type="button" aria-pressed={saved} onClick={toggle} className="mt-6 rounded-lg bg-blue-700 text-white px-5 py-3">
        {saved ? "Remove from reading list" : "Save to reading list"}
      </button>
      {saved && <Link to="/shop?saved=1" className="block mt-4 text-blue-700">View reading list →</Link>}
      {error && <p role="alert">Please allow browser storage to save books.</p>}
      </div>
    </article>
  </main>;
}

import { Link } from "react-router-dom";

export default function About() {
  return <main className="max-w-2xl mx-auto px-6 pt-32 pb-20">
    <h1 className="text-5xl font-serif">About LibraLink</h1>
    <p className="my-6 text-lg leading-8">Browse the catalogue by title, author or category. Open a book to read its description and save it for later.</p>
    <p className="mb-8 text-slate-600">Your reading list stays in this browser. You can use it without an account.</p>
    <Link className="text-blue-700 font-semibold" to="/shop">Browse the catalogue →</Link>
  </main>;
}

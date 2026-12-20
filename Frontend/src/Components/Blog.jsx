import { Link } from "react-router-dom";

export default function Blog() {
  return <main className="max-w-2xl mx-auto px-6 pt-32 pb-20">
    <h1 className="text-4xl font-serif">Reading notes</h1>
    <h2 className="text-2xl font-semibold mt-10">How to start a reading list</h2>
    <p className="my-5 leading-7">Pick one author you already enjoy, then try a genre you rarely read. Save a book from each. When you finish the first, compare how both writers introduce a place in their opening pages.</p>
    <Link className="text-blue-700 font-semibold" to="/shop">Find your next book →</Link>
  </main>;
}

import { useEffect, useState } from "react";
import { readingList } from "../readingList";
import { Link, useSearchParams } from "react-router-dom";
import { books } from "../catalogue";
import { CardThree } from "./Card";

export default function Shop() {
  const [items, setItems] = useState(null);
  const [error, setError] = useState(false);
  const [attempt, retry] = useState(0);
  const [params, setParams] = useSearchParams();
  const query = params.get("q") || "";
  useEffect(() => {
    const controller = new AbortController();
    setError(false);
    books(controller.signal).then(setItems).catch(() => {
      if (!controller.signal.aborted) setError(true);
    });
    return () => controller.abort();
  }, [attempt]);
  const savedOnly = params.get("saved") === "1";
  const saved = new Set(readingList());
  const matches = items?.filter(book => (!savedOnly || saved.has(book._id)) && [book.bookTitle, book.authorName, book.category]
    .some(value => value?.toLowerCase().includes(query.toLowerCase().trim())));
  return (
    <main className="max-w-7xl mx-auto px-5 pt-32 pb-16">
      <h1 className="font-serif text-5xl mb-6">{savedOnly ? "Reading list" : "Book catalogue"}</h1>
      {savedOnly && <p className="mb-5">Saved in this browser. <Link className="text-blue-700" to="/shop">Browse all books →</Link></p>}
      <input type="search" aria-label="Search books" placeholder="Title, author or category" value={query}
        onChange={e => setParams({ ...(savedOnly && { saved:"1" }), ...(e.target.value && { q:e.target.value }) }, {replace:true})}
        className="rounded-lg px-4 py-3 w-full max-w-lg border border-gray-300" />
      <div role="status" className="my-6 text-slate-600">
        {error ? <>The catalogue is unavailable. <button className="underline" onClick={() => retry(a=>a+1)}>Retry</button></> :
          !matches ? "Loading books…" : !matches.length ? (query ? "No matching books." : savedOnly ? "Open a book in the catalogue to save it here." : "No books yet.") :
          matches.length + (matches.length === 1 ? " book" : " books")}
      </div>
      {items?.[0]?._id?.startsWith("classic-") && (
        <p className="mb-6 text-sm text-slate-600">The live catalogue is offline. Browse eight classics while it reconnects.{" "}
          <button className="underline" onClick={() => retry(a => a + 1)}>Retry</button>
        </p>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {matches?.map(book => <CardThree book={book} key={book._id} />)}
      </div>
    </main>
  );
}

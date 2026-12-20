import { Link } from "react-router-dom";

export default function MyFooter() {
  return (
    <footer className="bg-[#C3DDFD] mt-8">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-6 px-5 py-10">
        <Link to="/" className="text-blue-800 font-bold text-xl">LibraLink</Link>
        <nav aria-label="Footer" className="flex flex-wrap gap-6 text-sm font-medium">
          <Link to="/shop">All books</Link>
          <Link to="/shop?saved=1">Reading list</Link>
          <Link to="/about">About</Link>
        </nav>
      </div>
    </footer>
  );
}

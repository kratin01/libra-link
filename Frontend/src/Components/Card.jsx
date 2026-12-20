import { Link } from "react-router-dom";
export function CardThree({book}) {
  return <Link to={"/book/" + book._id} className="group block rounded-xl border p-4 hover:shadow-lg">
    <img className="mx-auto w-full h-72 object-contain" src={book.imageURL} alt=""/>
    <p className="text-sm mt-5 text-teal-700">{book.category}</p>
    <h2 className="text-xl font-semibold group-hover:underline mt-1">{book.bookTitle}</h2>
    <p className="mt-2 mb-3 text-gray-600">{book.authorName}</p>
    <span className="text-blue-700 font-medium">View details →</span>
  </Link>;
}

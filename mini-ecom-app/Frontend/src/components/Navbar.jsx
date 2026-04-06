import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-black text-white px-8 py-4 flex justify-between items-center">
      <h1 className="text-xl font-bold tracking-wide">MiniStore</h1>

      <div className="flex gap-6 text-sm">
        <Link to="/" className="hover:text-gray-400">Products</Link>
        <Link to="/add-product" className="hover:text-gray-400">Add Product</Link>
        <Link to="/add-category" className="hover:text-gray-400">Add Category</Link>
      </div>
    </nav>
  );
}
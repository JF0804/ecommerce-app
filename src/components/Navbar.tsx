import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-black text-white px-8 py-4 shadow-lg">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold tracking-wide">
          ShopEasy
        </h1>

        <div className="space-x-6 text-lg">
          <Link to="/" className="hover:text-indigo-400 transition">
            Home
          </Link>
          <Link to="/cart" className="hover:text-indigo-400 transition">
            Cart
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

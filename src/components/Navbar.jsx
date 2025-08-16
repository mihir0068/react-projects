import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center shadow">
      <h1 onClick={() => navigate("/")} className="text-xl font-bold cursor-pointer">
        💰 Finance Tracker
      </h1>
      <div className="flex gap-4">
        <Link to="/" className="hover:underline">Home</Link>
        <Link to="/add" className="hover:underline">Add</Link>
        <Link to="/about" className="hover:underline">About</Link>
      </div>
    </nav>
  );
}

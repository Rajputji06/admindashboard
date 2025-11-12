import { useNavigate } from "react-router-dom";

export default function Navbar({ setIsLoggedIn }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    setIsLoggedIn(false);
    navigate("/");
  };

  return (
    <nav className="bg-white shadow-sm p-4 flex justify-between items-center">
      <div>
        <h1 className="text-2xl font-bold text-blue-600 tracking-wide">
          MAYONG
        </h1>
        <p className="text-sm text-gray-400">
          AI-based Dark Web Monitoring
        </p>
      </div>

      <button
        onClick={handleLogout}
        className="border border-gray-300 hover:bg-gray-100 text-gray-700 px-4 py-2 rounded-lg transition"
      >
        Logout
      </button>
    </nav>
  );
}

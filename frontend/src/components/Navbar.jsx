import axios from "axios";

export default function Navbar({ onLogout }) {
  const logout = async () => {
    await axios.post(
      "http://localhost:5000/users/logout",
      {},
      {
        headers: { Authorization: localStorage.getItem("token") }
      }
    );
    onLogout();
  };

  return (
    <div className="bg-white shadow p-4 flex justify-between">
      <h1 className="text-xl font-bold">🛒 Shop</h1>
      <button onClick={logout} className="text-red-500">
        Logout
      </button>
    </div>
  );
}

import { useState } from "react";
import Login from "./components/Login";
import ItemList from "./components/ItemList";
import Navbar from "./components/Navbar";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));

  const handleLogin = (t) => {
    localStorage.setItem("token", t);
    setToken(t);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {token && <Navbar onLogout={handleLogout} />}
      {!token ? <Login onLogin={handleLogin} /> : <ItemList />}
    </div>
  );
}

export default App;

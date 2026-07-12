import { FaCheckCircle } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="navbar">
      <FaCheckCircle size={28} />
      <h1>Todo Dashboard</h1>
    </nav>
  );
}

export default Navbar;
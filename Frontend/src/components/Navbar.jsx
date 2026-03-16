import { Link, useNavigate } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import "./Navbar.css"
function Navbar() {

  const navigate = useNavigate();

  const logout = () => {

    localStorage.removeItem("token");

    navigate("/login");

  };

  return (
    <nav className="Navbar">
        <div id="nav_item1">
            <h2>Foodie Hub</h2>

        </div>
        <div id="nav_item2">
      <Link to="/" >Menu</Link>

      <Link to="/reservation" >
        Reservation
      </Link>

      <Link to="/login" >
        Login
      </Link>

      <Link to="/register" >
        Register
      </Link>

      <Link to="/cart">Cart 🛒</Link>


      <Link to="/admin">Admin</Link>

      <button onClick={logout}>Logout</button>
      </div>

    </nav>
  );

}

export default Navbar;
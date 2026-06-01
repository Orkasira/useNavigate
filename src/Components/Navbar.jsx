import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <>
      <nav>
        <Link to="/">Home</Link>

        <NavLink
          to="/about"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          About
        </NavLink>

        <NavLink
          to="/dashboard"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Dashboard
        </NavLink>
      </nav>
    </>
  );
}

export default Navbar;

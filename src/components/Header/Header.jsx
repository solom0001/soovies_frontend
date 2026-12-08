import { NavLink, Link } from "react-router";
import "./header.css";

export default function Header() {
  return (
    <nav className="header full-bleed">
      <li>
        <NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>
          Movies
        </NavLink>
      </li>
      <li>
        <NavLink to="/publishers" className={({ isActive }) => (isActive ? "active" : "")}>
          Publishers
        </NavLink>
      </li>
      <li>
        <NavLink to="/users" className={({ isActive }) => (isActive ? "active" : "")}>
          Users
        </NavLink>
      </li>
    </nav>
  );
}

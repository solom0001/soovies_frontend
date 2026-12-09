import { NavLink, Link } from "react-router";
import "./header.css";

export default function Header() {
  return (
    <header className="header full-bleed">
      <Link to="/" className="logo">
        SOOvies
      </Link>

      <nav className="navigation">
        <ul>
          <li>
            <NavLink to="/" end>
              Movies
            </NavLink>
          </li>

          <li>
            <NavLink to="/publishers">Publishers</NavLink>
          </li>

          <li>
            <NavLink to="/genres">Genres</NavLink>
          </li>

          <li>
            <NavLink to="/users">Users</NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}

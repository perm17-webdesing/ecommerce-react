import { Link, NavLink } from "react-router-dom";
import { categories } from "../data/categories";
import CartWidget from "./CartWidget";

const NavBar = () => (
  <header className="site-header">
    <div className="site-header__bar wrap">
      <Link to="/" className="wordmark" aria-label="ohm. Inicio">
        ohm<span>.</span>
      </Link>
      <CartWidget />
    </div>
    <nav className="cat-nav" aria-label="Categorías">
      <ul className="cat-nav__list wrap">
        <li>
          <NavLink to="/" end className="cat-nav__link">
            Todo
          </NavLink>
        </li>
        {categories.map((cat) => (
          <li key={cat.id}>
            <NavLink
              to={`/categoria/${cat.id}`}
              className="cat-nav__link"
              style={{ "--band": cat.band }}
            >
              {cat.name}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  </header>
);

export default NavBar;

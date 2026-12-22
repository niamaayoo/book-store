import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar">
  <div className="nav-links">
    <NavLink to="/">Accueil</NavLink>
    <NavLink to="/books">Livres</NavLink>
    <NavLink to="/contact">Contact</NavLink>
    <NavLink to="/login">Login</NavLink>
  </div>
</nav>
  );
}

export default Navbar;
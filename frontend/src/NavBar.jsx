import { Link, NavLink } from 'react-router-dom';
import './styles/NavBar.css';

export function Navbar({ user, onLogout }) {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo" style={{ textDecoration: 'none', color: 'inherit' }}>
        Auto<span>Moto</span>
      </Link>

      <div className="navbar-links">
        <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          Accueil
        </NavLink>

        {user && (
          <>
            <NavLink to="/voitures" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Voitures
            </NavLink>
            <NavLink to="/motos" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Motos
            </NavLink>
          </>
        )}
      </div>

      <div className="navbar-actions">
        {user ? (
          <>
            <NavLink to="/profil" title="Modifier mon profil" className={({ isActive }) => `nav-profile ${isActive ? 'active' : ''}`}>
              {user.name} 
            </NavLink>
            <button className="secondary" onClick={onLogout}>
              Déconnexion
            </button>
          </>
        ) : (
          <>
            <Link to="/connexion">
              <button className="secondary">Connexion</button>
            </Link>
            <Link to="/inscription">
              <button>Inscription</button>
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

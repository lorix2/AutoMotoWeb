import { Link } from 'react-router-dom';
import './styles/Auth.css';

export default function NotFound() {
  return (
    <section className="auth-container" style={{ textAlign: 'center' }}>
      <h1 style={{ fontSize: '4rem', marginBottom: '0.5rem' }}>404</h1>
      <p style={{ marginBottom: '1.5rem', color: '#cbd5e1' }}>
        Oups ! La page que tu cherches n'existe pas.
      </p>
      <Link to="/" className="auth-submit" style={{ display: 'inline-block', textDecoration: 'none' }}>
        Retour à l'accueil
      </Link>
    </section>
  );
}

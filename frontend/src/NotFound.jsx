import { Link } from 'react-router-dom';
import './styles/ErrorPage.css';

export default function NotFound() {
  return (
    <section className="Error-container" >
      <h1 className="Error-text">404</h1>
      <p className="Error-text">
        Oups ! La page que tu cherches n'existe pas.
      </p>
      <Link to="/" className="home-button">
        Retour à l'accueil
      </Link>
    </section>
  );
}

import { Link } from 'react-router-dom';
import './styles/Home.css';

export default function Home({ user }) {
  return (
    <section className="home-section">
      <div className="home-header">
        <h1>Bienvenue sur AutoMoto</h1>
        <p>
          {user
            ? `Bonjour ${user.name}`
            : "Connectez-vous pour accéder au catalogue des voitures et des motos."}
        </p>
      </div>
              <div className="home-banner">
  <div className="home-banner-content">
    <span className="home-banner-badge">AutoMoto Garage</span>
    <h2>Créez la collection de voitures et motos de vos rêves</h2>
    <p>
      Ajoutez vos modèles favoris, suivez votre garage personnel et explorez
      des machines d'exception à tout moment.
    </p>
  </div>
  <Link to="/profil" className="home-banner-btn">
    Voir ma collection →
  </Link>
</div>


      {user && (
      <div className="home-center">
        <Link to="/voitures" className="home-card">
          <img src="/voiture-home.jpg" alt="Voitures" />
          <div className="home-card-overlay">
            <h2>Voitures</h2>
            <span>Explorer le catalogue</span>
          </div>
        </Link>

        <Link to="/motos" className="home-card">
          <img src="/moto-home.jpg" alt="Motos" />
          <div className="home-card-overlay">
            <h2>Motos</h2>
            <span>Explorer le catalogue</span>
          </div>
        </Link>
      </div>
       )}
    </section>
  );
}

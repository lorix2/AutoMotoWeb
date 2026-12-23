import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './styles/Auth.css';
import API from './api/api';


export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const [error, setError] = useState('');


  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      await API.post('/users/', {
        name,
        email,
        password,
      });
      navigate('/connexion');
    } catch (err) {
      console.error("Erreur lors de l'inscription:", err);
      setError("Impossible de créer le compte (email déjà utilisé ?).");
    }
  };

  return (
    <div className="auth-page">
        <section className="auth-container">
        <h1>Inscription</h1>
        <form className="auth-form" onSubmit={handleSubmit}>
            <label className="auth-field">
            Nom
            <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
            />
            </label>

            <label className="auth-field">
            Email
            <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
            />
            </label>

            <label className="auth-field">
            Mot de passe
            <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
            />
            </label>

            <button className="auth-submit" type="submit">
            Créer un compte
            </button>
        </form>

        <p className="auth-link">
            Déjà un compte ? <Link to="/connexion">Connexion</Link>
        </p>
        {error && <p className="auth-error">{error}</p>}
        </section>
    </div>
  );
}

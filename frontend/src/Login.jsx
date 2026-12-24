import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser } from './api/users';
import './styles/Auth.css';

export default function Login({ setUser }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const data = await loginUser({ email, password });
            setUser(data.user);
            navigate('/');
        } catch (err) {
            console.error('Erreur lors du login:', err);
            setError(err.response?.data?.detail || 'Mauvais identifiants');
        }
    };



    return (
        <div className="auth-page">
            <section className="auth-container">
            <h1>Connexion</h1>
            <form className="auth-form" onSubmit={handleSubmit}>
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
                Se connecter
                </button>
            </form>

            <p className="auth-link">
                Pas encore de compte ? <Link to="/inscription">Inscription</Link>
            </p>
            {error && <p className="auth-error">{error}</p>}
            </section>
            
        </div>
    );
}

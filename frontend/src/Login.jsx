import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from './api/api';
import './styles/Auth.css';

export default function Login({ setUser }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();
    const [error, setError] = useState('');

    const onLogin = async (values) => {
        const payload = {
        email: values.email,
        password: values.password,
        };

        try {
        const { data } = await API.post('/users/login', payload);
        setUser(data.user);
        navigate('/');
        } catch (error) {
        console.error('Erreur lors du login:', error);
        throw err;
        }
    };

        const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            await onLogin({ email, password });
        } catch (err) {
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

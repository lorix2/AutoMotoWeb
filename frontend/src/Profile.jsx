import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import API from './api/api';
import './styles/Profiles.css';

export default function Profile({ user }) {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const isAdmin = user?.role === 'admin';

  useEffect(() => {
    if (!isAdmin) return;

    const fetchUsers = async () => {
      try {
        const res = await API.get('/users/');
        setUsers(res.data);
      } catch (err) {
        console.error(err);
        setError("Impossible de charger la liste des utilisateurs.");
      }
    };

    fetchUsers();
  }, [isAdmin]);

  if (!user) {
    return <Navigate to="/connexion" replace />;
  }

  const handlePromote = async (userId) => {
    setError('');
    setMessage('');
    try {
      const res = await API.patch(`/users/${userId}/promote`);
      setUsers((prev) =>
        prev.map((u) => (u.id === userId ? res.data : u))
      );
      setMessage(`Utilisateur ${res.data.name} promu administrateur.`);
    } catch (err) {
      console.error(err);
      setError("Erreur lors de la promotion de l'utilisateur.");
    }
  };

    const handleDelete = async (userId) => {
    setError('');
    setMessage('');
    try {
      await API.delete(`/users/${userId}`);
      setUsers((prev) => prev.filter((u) => u.id !== userId));
      setMessage("Utilisateur supprimé avec succès.");
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.detail || "Erreur lors de la suppression de l'utilisateur."
      );
    }
  };


  return (
    <div className="profile-page">
      <section className={`profile-card ${isAdmin ? 'profile-card-admin' : ''}`}>
        <h1 className="profile-title">Mon profil</h1>

        <div className="profile-info">
          <p><strong>Nom :</strong> {user.name}</p>
          <p><strong>Email :</strong> {user.email}</p>
          <p><strong>Rôle :</strong> {user.role || 'user'}</p>
        </div>

        {isAdmin && (
          <div className="profile-admin-section">
            <h2 className="profile-subtitle">Gestion des utilisateurs</h2>

            {error && <p className="profile-error">{error}</p>}
            {message && <p className="profile-success">{message}</p>}

            <div className="profile-table-wrapper">
              <table className="profile-table">
                <thead>
                  <tr>
                    <th>Nom</th>
                    <th>Email</th>
                    <th>Rôle</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.id}>
                      <td>{u.name}</td>
                      <td>{u.email}</td>
                      <td>{u.role}</td>
                      <td className="profile-actions">
                        {u.role !== 'admin' ? (
                            <button
                            className="profile-promote-btn"
                            onClick={() => handlePromote(u.id)}
                            >
                            Promouvoir Admin
                            </button>
                        ) : (
                            <span className="profile-admin-badge">Admin</span>
                        )}

                        {u.id !== 1 && (
                            <button
                            className="profile-delete-btn"
                            onClick={() => handleDelete(u.id)}
                            >
                            Supprimer
                            </button>
                        )}
                        </td>

                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

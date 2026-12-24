import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import BikeCards from "./BikeCards";
import { getMyBikes } from "./api/bikes";
import './styles/Profiles.css';
import { getUsers, updateUser, deleteUser, promoteUser, demoteUser } from "./api/users";

export default function Profile({ user, setUser }) {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [password, setPassword] = useState("");
  const [myBikes, setMyBikes] = useState([]);

  const isAdmin = user?.role === 'admin';

  useEffect(() => {
    if (!isAdmin) return;

    const fetchUsers = async () => {
      try {
        const data = await getUsers();
        setUsers(data);
      } catch (err) {
        console.error(err);
        setError("Impossible de charger la liste des utilisateurs.");
      }
    };

    fetchUsers();
  }, [isAdmin]);

  useEffect(() => {
    if (!user) return;

    const fetchMyBikes = async () => {
      try {
        const data = await getMyBikes();
        setMyBikes(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchMyBikes();
  }, [user]);

  if (!user) {
    return <Navigate to="/connexion" replace />;
  }

  const handlePromote = async (userId) => {
    setError('');
    setMessage('');
    try {
      const updated = await promoteUser(userId);
      setUsers((prev) =>
        prev.map((u) => (u.id === userId ? updated : u))
      );
      setMessage(`Utilisateur ${updated.name} promu administrateur.`);
    } catch (err) {
      console.error(err);
      setError("Erreur lors de la promotion de l'utilisateur.");
    }
  };

  const handleDemote = async (userId) => {
    try {
      await demoteUser(userId);
      setUsers((prev) =>
        prev.map((u) => (u.id === userId ? { ...u, role: 'user' } : u))
      );
      setMessage(`Utilisateur rétrogradé utilisateur.`);
    } catch (err) {
      console.error('Erreur lors de la rétrogradation:', err);
    }
  };

  const handleDelete = async (userId) => {
    setError('');
    setMessage('');
    try {
      await deleteUser(userId);
      setUsers((prev) => prev.filter((u) => u.id !== userId));
      setMessage("Utilisateur supprimé avec succès.");
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.detail || "Erreur lors de la suppression de l'utilisateur."
      );
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      const payload = {
        name,
        email,
        ...(password.trim() !== "" && { password }),
      };
      const updated = await updateUser(user.id, payload);
      setUser(updated);
      setPassword("");
      setMessage("Informations mises à jour avec succès !");
    } catch (err) {
      console.error("Erreur mise à jour profil:", err);
      setError(err.response?.data?.detail || "Impossible de mettre à jour le profil");
    }
  };

  return (
    <div className="profile-page">
      <section className={`profile-card ${isAdmin ? 'profile-card-admin' : ''}`}>
        <h1 className="profile-title">Mon profil</h1>
        <form onSubmit={handleSubmit}>
          <div className="profile-container">
            <label htmlFor="name">Nom :</label>
            <input
              className="input-form"
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <label htmlFor="email">Email :</label>
            <input
              className="input-form"
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <label htmlFor="pass">Nouveau mot de passe : (Laissez vide pour ne pas changer)</label>
            <input
              type="password"
              className="input-form"
              id="pass"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button type="submit" className="profile-submit">
              Enregistrer les modifications
            </button>
          </div>
        </form>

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
                          <>
                            <span className="profile-admin-badge">Admin</span>
                            {u.id !== 1 && (
                              <button
                                className="profile-promote-btn"
                                onClick={() => handleDemote(u.id)}
                              >
                                Rétrograder User
                              </button>
                            )}
                          </>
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

        <h2>Mon inventaire de moto</h2>
        {myBikes.length === 0 ? (
          <p>Tu n'as pas encore de moto dans ta collection.</p>
        ) : (
          <div className="bikes-grid">
            {myBikes.map((bike) => (
              <BikeCards key={bike.id} bike={bike} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

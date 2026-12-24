import { useState } from 'react';
import { RouterProvider, createBrowserRouter, Navigate } from 'react-router-dom';
import './styles/App.css';

import Root from './Root';
import Home from './Home';
import Login from './Login';
import Register from './Register';
import NotFound from './NotFound';
import Profile from './Profile';
import Bikes from './Bikes';
import { logoutUser } from './api/users';
import BikeForm from './BikeForm';
import BikeDetail from "./BikeDetails";



function App() {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('user');
      return saved && saved !== 'undefined' ? JSON.parse(saved) : null;
    } catch {
      localStorage.removeItem('user');
      return null;
    }
  });

  const handleSetUser = (userData) => {
    setUser(userData);
    if (userData) {
      localStorage.setItem('user', JSON.stringify(userData));
    } else {
      localStorage.removeItem('user');
    }
  };

  const handleLogout = async () => {
    try {
      await logoutUser();
    } catch (err) {
        console.error('Erreur lors de la déconnexion:', err);
    } finally {
        setUser(null);
        localStorage.removeItem('user');
    }


    
  };

  const router = createBrowserRouter([
    {
      path: '/',
      element: <Root user={user} onLogout={handleLogout} />,
      errorElement: <NotFound />,
      children: [
        {
          index: true,
          element: <Home user={user}/>,
        },
        {
          path: 'connexion',
          element: <Login setUser={handleSetUser} />,
        },
        {
          path: 'inscription',
          element: <Register />,
        },
        {
          path: 'profil',
          element: <Profile user={user} setUser={setUser} />,
        },
        {
          path: 'motos',
          element: user ? <Bikes user={user}/> : <Navigate to="/connexion" replace />,
        },
        {
          path: 'motos/ajouter',
          element: user?.role === 'admin' ? <BikeForm /> : <Navigate to="/motos" replace />,
        },
        {
          path: 'motos/:id',
          element: user ? <BikeDetail user={user}/> : <Navigate to="/connexion" replace />,
        },

        {
          path: '*',
          element: <NotFound />,
        },

      ],
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;

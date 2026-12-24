import { useState } from 'react';
import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import './styles/App.css';
import API from './api/api';
import Root from './Root';
import Home from './Home';
import Login from './Login';
import Register from './Register';
import NotFound from './NotFound';
import Profile from './Profile';
import Bikes from './Bikes';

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

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    API.post('/users/logout');
  };

  const router = createBrowserRouter([
    {
      path: '/',
      element: <Root user={user} onLogout={handleLogout} />,
      errorElement: <NotFound />,
      children: [
        {
          index: true,
          element: <Home />,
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
          element: <Bikes/>,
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

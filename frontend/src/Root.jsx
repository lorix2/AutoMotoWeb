import { Outlet } from 'react-router-dom';
import { Navbar } from './NavBar';

export default function Root({ user, onLogout }) {
  return (
    <>
      <Navbar user={user} onLogout={onLogout} />
      <main className="hero-bg">
        <Outlet />
      </main>
    </>
  );
}

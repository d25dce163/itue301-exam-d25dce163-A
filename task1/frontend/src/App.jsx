import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import NavBar from './components/NavBar.jsx';
import Footer from './components/Footer.jsx';
import AppRoutes from './routes/AppRoutes.jsx';

export default function App() {
  const { pathname, hash } = useLocation();
  useEffect(() => { if (!hash) window.scrollTo(0, 0); }, [pathname, hash]);
  return (
    <>
      <NavBar />
      <main key={pathname} className="fade-in"><AppRoutes /></main>
      <Footer />
    </>
  );
}

import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedEvents from './components/FeaturedEvents';
import Opportunities from './components/Opportunities';
import Collaborate from './components/Collaborate';
import Community from './components/Community';
import Footer from './components/Footer';
import EventDetail from './pages/EventDetail';
import CollaboratePage from './pages/CollaboratePage';
import CategoryPage from './pages/CategoryPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <FeaturedEvents />
        <Opportunities />
        <Collaborate />
        <Community />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/events/:slug" element={<EventDetail />} />
        <Route path="/collaborate" element={<CollaboratePage />} />
        <Route path="/explore/:slug" element={<CategoryPage />} />
      </Routes>
    </>
  );
}

import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import PageRoot from './components/layout/PageRoot';
import HomePage from './pages/HomePage';
import InstructionsPage from './pages/InstructionsPage';
import LicensesPage from './pages/LicensesPage';
import StyleGuidePage from './pages/StyleGuidePage';
import ChangelogPage from './pages/ChangelogPage';
import AboutPage from './pages/AboutPage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import ServicesPage from './pages/ServicesPage';
import ContactPage from './pages/ContactPage';
import './styles/pages.css';
import './styles/footer.css';
import './styles/nav.css';
import NotFoundPage from './pages/NotFoundPage';
import { handleAnchorClick, resetScroll } from './lib/smoothScroll';

export default function App() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  useEffect(() => {
    if (!hash) resetScroll();
  }, [pathname, hash]);

  return (
    <Routes>
      <Route
        path="/"
        element={
          <PageRoot>
            <HomePage />
          </PageRoot>
        }
      />
      <Route
        path="/instructions"
        element={
          <PageRoot>
            <InstructionsPage />
          </PageRoot>
        }
      />
      <Route
        path="/licenses"
        element={
          <PageRoot>
            <LicensesPage />
          </PageRoot>
        }
      />
      <Route
        path="/style-guide"
        element={
          <PageRoot>
            <StyleGuidePage />
          </PageRoot>
        }
      />
      <Route
        path="/changelog"
        element={
          <PageRoot>
            <ChangelogPage />
          </PageRoot>
        }
      />
      <Route
        path="/about"
        element={
          <PageRoot>
            <AboutPage />
          </PageRoot>
        }
      />
      <Route
        path="/projects"
        element={
          <PageRoot>
            <ProjectsPage />
          </PageRoot>
        }
      />
      <Route
        path="/projects/:slug"
        element={
          <PageRoot>
            <ProjectDetailPage />
          </PageRoot>
        }
      />
      <Route
        path="/services"
        element={
          <PageRoot>
            <ServicesPage />
          </PageRoot>
        }
      />
      <Route
        path="/contact"
        element={
          <PageRoot>
            <ContactPage />
          </PageRoot>
        }
      />
      <Route
        path="*"
        element={
          <PageRoot>
            <NotFoundPage />
          </PageRoot>
        }
      />
    </Routes>
  );
}

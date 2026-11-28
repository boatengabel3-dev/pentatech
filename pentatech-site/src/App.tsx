import { Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import Home from './pages/Home';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Innovation from './pages/Innovation';
import Achievements from './pages/Achievements';
import About from './pages/About';
import Community from './pages/Community';
import Partnerships from './pages/Partnerships';
import Join from './pages/Join';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

// the admin is only downloaded when someone opens /admin
const AdminApp = lazy(() => import('./admin/AdminApp'));

export default function App() {
  return (
    <Routes>
      <Route
        path="/admin/*"
        element={
          <Suspense fallback={<div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', color: '#8c887e' }}>Loading…</div>}>
            <AdminApp />
          </Suspense>
        }
      />
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="projects" element={<Projects />} />
        <Route path="projects/:id" element={<ProjectDetail />} />
        <Route path="innovation" element={<Innovation />} />
        <Route path="achievements" element={<Achievements />} />
        <Route path="about" element={<About />} />
        <Route path="community" element={<Community />} />
        <Route path="partnerships" element={<Partnerships />} />
        <Route path="join" element={<Join />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

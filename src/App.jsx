import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './layout/Layout.jsx';
import PortfolioPage from './pages/PortfolioPage.jsx';
import ProjectsPage from './pages/ProjectsPage.jsx';
import EducationPage from './pages/EducationPage.jsx';

// Given: every route already works. "/" is the public landing page, on its own. Everything under /manage shares
// the manager Layout (the sidebar); its pages render in the Layout's <Outlet />.
export default function App() {
  return (
    <Routes>
      <Route index element={<PortfolioPage />} />
      <Route path="manage" element={<Layout />}>
        <Route index element={<Navigate to="projects" replace />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="education" element={<EducationPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

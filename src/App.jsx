import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/public/Home';
import Work from './pages/public/Work';
import CaseStudy from './pages/public/CaseStudy';
import Services from './pages/public/Services';
import About from './pages/public/About';
import Contact from './pages/public/Contact';
import SignIn from './pages/public/SignIn';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminProjects from './pages/admin/AdminProjects';
import AdminLeads from './pages/admin/AdminLeads';
import AdminStaff from './pages/admin/AdminStaff';
import AdminStaffNew from './pages/admin/AdminStaffNew';
import AdminLab from './pages/admin/AdminLab';
import AdminNewProject from './pages/admin/AdminNewProject';
import AdminNewLead from './pages/admin/AdminNewLead';
import AdminNewExperiment from './pages/admin/AdminNewExperiment';
import AdminSettings from './pages/admin/AdminSettings';
import AdminProfile from './pages/admin/AdminProfile';
import TeamDashboard from './pages/team/TeamDashboard';
import TeamProduction from './pages/team/TeamProduction';
import TeamTimeTracking from './pages/team/TeamTimeTracking';
import TeamSettings from './pages/team/TeamSettings';
import TeamCollabHub from './pages/team/TeamCollabHub';
import ScrollToTop from './components/ScrollToTop';
import SmoothScroll from './components/SmoothScroll';
import CustomCursor from './components/CustomCursor';

const pageVariants = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.4, ease: "easeIn" } }
};

function AppContent() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');
  const isTeamRoute = location.pathname.startsWith('/team');
  const isSignInPage = location.pathname === '/signin';
  const hideGlobalLayout = isAdminRoute || isTeamRoute || isSignInPage;

  return (
    <div className="flex flex-col min-h-screen relative">
      <CustomCursor />
      {!hideGlobalLayout && <Navbar />}
      <main className="flex-grow relative">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={
              <motion.div {...pageVariants}><Home /></motion.div>
            } />
            <Route path="/work" element={
              <motion.div {...pageVariants}><Work /></motion.div>
            } />
            <Route path="/work/:slug" element={
              <motion.div {...pageVariants}><CaseStudy /></motion.div>
            } />
            <Route path="/services" element={
              <motion.div {...pageVariants}><Services /></motion.div>
            } />
            <Route path="/about" element={
              <motion.div {...pageVariants}><About /></motion.div>
            } />
            <Route path="/contact" element={
              <motion.div {...pageVariants}><Contact /></motion.div>
            } />
            <Route path="/signin" element={
              <motion.div {...pageVariants}><SignIn /></motion.div>
            } />
            <Route path="/admin" element={
              <motion.div {...pageVariants}><AdminDashboard /></motion.div>
            } />
            <Route path="/admin/projects" element={
              <motion.div {...pageVariants}><AdminProjects /></motion.div>
            } />
            <Route path="/admin/leads" element={
              <motion.div {...pageVariants}><AdminLeads /></motion.div>
            } />
            <Route path="/admin/staff" element={
              <motion.div {...pageVariants}><AdminStaff /></motion.div>
            } />
            <Route path="/admin/staff/new" element={
              <motion.div {...pageVariants}><AdminStaffNew /></motion.div>
            } />
            <Route path="/admin/the-lab" element={
              <motion.div {...pageVariants}><AdminLab /></motion.div>
            } />
            <Route path="/admin/projects/new" element={
              <motion.div {...pageVariants}><AdminNewProject /></motion.div>
            } />
            <Route path="/admin/leads/new" element={
              <motion.div {...pageVariants}><AdminNewLead /></motion.div>
            } />
            <Route path="/admin/the-lab/new" element={
              <motion.div {...pageVariants}><AdminNewExperiment /></motion.div>
            } />
            <Route path="/admin/settings" element={
              <motion.div {...pageVariants}><AdminSettings /></motion.div>
            } />
            <Route path="/admin/profile" element={
              <motion.div {...pageVariants}><AdminProfile /></motion.div>
            } />
            <Route path="/team" element={
              <motion.div {...pageVariants}><TeamDashboard /></motion.div>
            } />
            <Route path="/team/production" element={
              <motion.div {...pageVariants}><TeamProduction /></motion.div>
            } />
            <Route path="/team/time-tracking" element={
              <motion.div {...pageVariants}><TeamTimeTracking /></motion.div>
            } />
            <Route path="/team/settings" element={
              <motion.div {...pageVariants}><TeamSettings /></motion.div>
            } />
            <Route path="/team/collab-hub" element={
              <motion.div {...pageVariants}><TeamCollabHub /></motion.div>
            } />
          </Routes>
        </AnimatePresence>
      </main>
      {!hideGlobalLayout && <Footer />}
    </div>
  );
}

function App() {
  return (
    <Router>
      <SmoothScroll>
        <ScrollToTop />
        <AppContent />
      </SmoothScroll>
    </Router>
  );
}

export default App;

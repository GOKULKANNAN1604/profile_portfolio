import { lazy, Suspense } from 'react';
import { Routes, Route, useLocation, Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { FaArrowLeft } from 'react-icons/fa';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ScrollToTop from './components/common/ScrollToTop';

// Simple Fallback
const LoadingFallback = () => (
  <div className="min-h-screen flex items-center justify-center bg-[#030014]">
    <div className="w-10 h-10 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin" />
  </div>
);

// Simple Page Wrapper
const PageWrapper = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.5 }}
  >
    {children}
  </motion.div>
);

// Lazy load sections
const Hero = lazy(() => import('./components/sections/Hero'));
const Skills = lazy(() => import('./components/sections/Skills'));
const Qualification = lazy(() => import('./components/sections/Qualification'));
const Projects = lazy(() => import('./components/sections/Projects'));
const Experience = lazy(() => import('./components/sections/Experience'));
const Contact = lazy(() => import('./components/sections/Contact'));
const EngineeringShowcase = lazy(() => import('./components/sections/EngineeringShowcase'));

// Full Pages for Deep Dives
const EditorShowcase = lazy(() => import('./components/sections/EditorShowcase'));
const NotificationSystem = lazy(() => import('./components/sections/NotificationSystem'));
const SecurityPipeline = lazy(() => import('./components/sections/SecurityPipeline'));
const DiagnosticViewer = lazy(() => import('./components/sections/DiagnosticViewer'));
const MultiTenantArchitecture = lazy(() => import('./components/sections/MultiTenantArchitecture'));
const TaskQueueShowcase = lazy(() => import('./components/sections/TaskQueueShowcase'));

const ProjectDetail = lazy(() => import('./components/pages/ProjectDetail'));
const NotFound = lazy(() => import('./components/pages/NotFound'));

function App() {
  const location = useLocation();
  const isFullscreenPage = 
    location.pathname === '/editor-showcase' || 
    location.pathname === '/live-feed' || 
    location.pathname === '/security-pipeline' || 
    location.pathname === '/diagnostic-viewer' ||
    location.pathname === '/multi-tenant' ||
    location.pathname === '/task-queue';

  const TopLeftBack = () => (
    <div className="fixed top-8 left-8 z-[100]">
      <Link 
        to="/#engineering" 
        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 text-yellow-400 font-black text-[10px] uppercase tracking-[0.2em] hover:bg-yellow-400 hover:text-black transition-all shadow-2xl"
      >
        <FaArrowLeft /> BACK TO DASHBOARD
      </Link>
    </div>
  );

  return (
    <div className="relative min-h-screen">
      <ScrollToTop />
      {!isFullscreenPage && <Navbar />}
      
      <AnimatePresence mode="wait">
        <Suspense fallback={<LoadingFallback />}>
          <Routes location={location} key={location.pathname}>
            {/* Main Landing Page */}
            <Route path="/" element={
              <PageWrapper>
                <main>
                  <Hero />
                  <Skills />
                  <Qualification />
                  <Projects />
                  <EngineeringShowcase />
                  <Experience />
                  <Contact />
                </main>
              </PageWrapper>
            } />

            {/* Dedicated Technical Pages */}
            <Route path="/editor-showcase" element={
              <PageWrapper>
                <div className="min-h-screen">
                  <TopLeftBack />
                  <EditorShowcase />
                </div>
              </PageWrapper>
            } />

            <Route path="/live-feed" element={
              <PageWrapper>
                <div className="min-h-screen">
                  <TopLeftBack />
                  <NotificationSystem />
                </div>
              </PageWrapper>
            } />

            <Route path="/security-pipeline" element={
              <PageWrapper>
                <div className="min-h-screen">
                  <TopLeftBack />
                  <SecurityPipeline />
                </div>
              </PageWrapper>
            } />

            <Route path="/diagnostic-viewer" element={
              <PageWrapper>
                <div className="min-h-screen">
                  <TopLeftBack />
                  <DiagnosticViewer />
                </div>
              </PageWrapper>
            } />

            <Route path="/multi-tenant" element={
              <PageWrapper>
                <div className="min-h-screen">
                  <TopLeftBack />
                  <MultiTenantArchitecture />
                </div>
              </PageWrapper>
            } />

            <Route path="/task-queue" element={
              <PageWrapper>
                <div className="min-h-screen">
                  <TopLeftBack />
                  <TaskQueueShowcase />
                </div>
              </PageWrapper>
            } />

            {/* Project Details */}
            <Route path="/project/:id" element={<ProjectDetail />} />
            
            {/* 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </AnimatePresence>

      {!isFullscreenPage && <Footer />}
    </div>
  );
}

export default App;

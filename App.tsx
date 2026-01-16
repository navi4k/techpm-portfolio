
import React, { Suspense } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.tsx';
import Footer from './components/Footer.tsx';
import { ThemeProvider } from './components/ThemeContext.tsx';

// Pages
import Home from './pages/Home.tsx';
import AboutPage from './pages/about/index.tsx'; 
import WorkPage from './pages/work/index.tsx';
import PersonalProjectsPage from './pages/personal-projects/index.tsx';
import BlogPage from './pages/blog/index.tsx';
import PromptsPage from './pages/prompts/index.tsx';
import CertificationsPage from './pages/certifications/index.tsx';
import DetailPage from './pages/details/Detail.tsx';

const LoadingFallback = () => (
  <div className="min-h-screen bg-slate-950 flex items-center justify-center">
    <div className="flex flex-col items-center gap-4">
      <div className="w-10 h-10 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
      <p className="text-cyan-500 font-bold uppercase tracking-widest text-xs">Initializing Portfolio</p>
    </div>
  </div>
);

function App() {
  return (
    <ThemeProvider>
      <Suspense fallback={<LoadingFallback />}>
        <Router>
          <div className="min-h-screen transition-colors duration-500 ease-in-out selection:bg-cyan-500/30">
            <Navbar />
            <main>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<AboutPage />} /> 
                <Route path="/work" element={<WorkPage />} />
                <Route path="/personal-projects" element={<PersonalProjectsPage />} />
                <Route path="/blog" element={<BlogPage />} />
                <Route path="/blog/:slug" element={<DetailPage />} />
                <Route path="/prompts" element={<PromptsPage />} />
                <Route path="/certifications" element={<CertificationsPage />} />
                <Route path="/details/:id" element={<DetailPage />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </Suspense>
    </ThemeProvider>
  );
}

export default App;

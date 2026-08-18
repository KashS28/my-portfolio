import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { Analytics } from "@vercel/analytics/react";
import Home from "./pages/index.js";
import "./styles/global.css";

// Lazy load routes for better performance
const Projects = lazy(() => import("./pages/projects.js"));
const Portfolio = lazy(() => import("./pages/portfolio.js"));

// Loading component
function LoadingSpinner() {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      color: '#58a6ff',
      fontSize: '1.1rem'
    }}>
      <div>Loading...</div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/portfolio" element={<Portfolio />} />
        </Routes>
      </Suspense>
      <SpeedInsights />
      <Analytics />
    </Router>
  );
}

export default App;
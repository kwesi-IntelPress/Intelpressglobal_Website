import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "@/src/pages/LandingPage";
import Dashboard from "@/src/pages/Dashboard";
import { motion, AnimatePresence } from "motion/react";

function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-brand-graphite text-white p-6 text-center">
      <h1 className="text-9xl font-display font-bold gradient-text mb-4">404</h1>
      <h2 className="text-3xl font-bold mb-8">Page Not Found</h2>
      <p className="text-gray-400 max-w-md mb-12">
        The page you are looking for doesn't exist or has been moved.
      </p>
      <a
        href="/"
        className="px-8 py-4 rounded-full bg-linear-to-r from-brand-cyan to-brand-purple text-white font-bold"
      >
        Back to Home
      </a>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AnimatePresence>
    </Router>
  );
}

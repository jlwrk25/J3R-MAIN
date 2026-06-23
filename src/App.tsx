/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { Home } from "./components/Home";
import { SystemPage } from "./components/SystemPage";
import { InstallPrompt } from "./components/InstallPrompt";
import { Ecosystem } from "./components/Ecosystem";
import { Security } from "./components/Security";
import { About } from "./components/About";
import { Privacy } from "./components/Privacy";
import { Terms } from "./components/Terms";
import { Contact } from "./components/Contact";
import { ServiceInquiry } from "./components/ServiceInquiry";

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const Footer = () => (
  <footer className="bg-black py-20 border-t border-dark-border">
    <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
      <div className="col-span-1 md:col-span-2">
        <div className="bg-capri-blue w-12 h-12 flex items-center justify-center font-bold text-black rounded-sm mb-6 shadow-[0_0_20px_rgba(0,191,255,0.3)]">
          J3R
        </div>
        <h3 className="text-2xl font-bold mb-4 italic">J3R Systems</h3>
        <p className="text-gray-500 max-w-sm mb-6">
          Lead architect in enterprise AI integration and sophisticated software solutions. Powered by Google Intelligence.
        </p>
        <div className="space-y-2 text-xs text-gray-400">
          <p className="flex items-center gap-2 tracking-tighter"><span className="text-capri-blue font-bold uppercase">Phone</span> +63 905 440 2302</p>
          <p className="flex items-center gap-2 tracking-tighter"><span className="text-capri-blue font-bold uppercase">Email</span> nat2@usa.com</p>
          <p className="flex items-center gap-2 tracking-tighter text-gray-500 uppercase font-bold text-[10px]">Banilad, Mandaue, Philippines</p>
        </div>
      </div>
      <div>
        <h4 className="font-bold mb-6 text-capri-blue uppercase text-xs tracking-widest">Navigation</h4>
        <ul className="space-y-4 text-gray-400 text-sm">
          <li><Link to="/ecosystem" className="hover:text-white transition-colors">Ecosystem</Link></li>
          <li><Link to="/security" className="hover:text-white transition-colors">Security</Link></li>
          <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
          <li><a href="#" className="hover:text-white transition-colors">API Reference</a></li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold mb-6 text-capri-blue uppercase text-xs tracking-widest">Corporate</h4>
        <ul className="space-y-4 text-gray-400 text-sm">
          <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
          <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
          <li><Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
          <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
          <li><Link to="/inquiry" className="hover:text-capri-blue transition-colors font-semibold">Service Inquiry</Link></li>
        </ul>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-4 mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-gray-600 text-[10px] uppercase font-bold tracking-widest gap-4">
      <div>© 2026 J3R Systems. All rights reserved. Powered by Google.</div>
      <div className="flex gap-8">
        <a href="#" className="hover:text-gray-400">LinkedIn</a>
        <a href="#" className="hover:text-gray-400">X (Twitter)</a>
        <a href="#" className="hover:text-gray-400">GitHub</a>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen selection:bg-capri-blue/30">
        <ScrollToTop />
        <InstallPrompt />
        <Navbar />
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/ecosystem" element={<Ecosystem />} />
            <Route path="/security" element={<Security />} />
            <Route path="/about" element={<About />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/inquiry" element={<ServiceInquiry />} />
            <Route path="/:categoryId/:subId" element={<SystemPage />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}


import { motion, AnimatePresence } from "motion/react";
import { Link, useLocation } from "react-router-dom";
import React, { useState, useEffect } from "react";
import { ChevronDown, Menu, X, Package, Users, Truck, LineChart, ShieldAlert } from "lucide-react";
import { NAVIGATION_DATA } from "../constants";

const Logo = () => (
  <Link to="/" className="flex items-center gap-2 group">
    <div className="bg-capri-blue w-10 h-10 flex items-center justify-center font-bold text-black rounded-sm transition-transform group-hover:scale-105">
      J3R
    </div>
    <span className="text-xl font-semibold tracking-tight text-white hidden sm:block">Systems</span>
  </Link>
);

interface NavDropdownProps {
  item: (typeof NAVIGATION_DATA)[0];
  isActive: boolean;
  key?: React.Key;
}

const NavDropdown = ({ item, isActive }: NavDropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const Icon = { Package, Users, Truck, LineChart, ShieldAlert }[item.icon] as any;

  return (
    <div 
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button 
        className={`flex items-center gap-1.5 px-3 py-2 text-sm font-medium transition-colors hover:text-capri-blue ${isActive ? 'text-capri-blue' : 'text-gray-300'}`}
      >
        {item.title}
        <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            className="absolute left-0 mt-0 w-64 bg-dark-card border border-dark-border shadow-2xl z-50 p-2 rounded-sm"
          >
            {item.subsections.map((sub) => (
              <Link
                key={sub.id}
                to={`/${item.id}/${sub.id}`}
                className="block px-4 py-3 text-sm text-gray-400 hover:text-white hover:bg-white/5 rounded-sm transition-colors"
                onClick={() => setIsOpen(false)}
              >
                <div className="font-semibold text-gray-200 mb-0.5">{sub.title}</div>
                <div className="text-xs line-clamp-1 opacity-60">AI Integrated Solutions</div>
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-dark-bg/90 backdrop-blur-md border-b border-dark-border' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <div className="flex items-center gap-8">
            <Logo />
            <div className="hidden lg:flex items-center gap-1">
              {NAVIGATION_DATA.map((item) => (
                <NavDropdown 
                  key={item.id} 
                  item={item} 
                  isActive={location.pathname.startsWith(`/${item.id}`)}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => (window as any).dispatchInstallPrompt?.()}
              className="hidden sm:block text-xs font-bold uppercase tracking-widest text-capri-blue hover:text-white transition-colors border border-capri-blue/50 px-4 py-2 hover:bg-capri-blue/10"
            >
              Install App
            </button>
            <Link 
              to="/inquiry" 
              className="hidden sm:block text-xs font-semibold uppercase tracking-widest text-white transition-all bg-capri-blue/20 border border-capri-blue/50 px-4 py-2 hover:bg-capri-blue hover:text-black shadow-[0_0_15px_rgba(0,191,255,0.2)]"
            >
              Get Started
            </Link>
            <button 
              className="lg:hidden p-2 text-gray-400"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            className="fixed inset-0 bg-dark-bg z-50 lg:hidden overflow-y-auto pt-20 px-6"
          >
            <div className="flex flex-col gap-6">
              {NAVIGATION_DATA.map((item) => (
                <div key={item.id} className="flex flex-col gap-3">
                  <div className="text-xl font-bold border-b border-dark-border pb-2 flex items-center gap-2">
                    {item.title}
                  </div>
                  <div className="grid grid-cols-1 gap-2 pl-4">
                    {item.subsections.map((sub) => (
                      <Link
                        key={sub.id}
                        to={`/${item.id}/${sub.id}`}
                        className="text-gray-400 py-1"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {sub.title}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
              <div className="flex flex-col gap-3 pt-4 border-t border-dark-border">
                <Link to="/inquiry" onClick={() => setIsMobileMenuOpen(false)} className="text-capri-blue font-bold uppercase tracking-widest text-sm underline decoration-2 underline-offset-4">Get Started</Link>
                <Link to="/ecosystem" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-200 font-bold uppercase tracking-widest text-sm">Ecosystem</Link>
                <Link to="/security" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-200 font-bold uppercase tracking-widest text-sm">Security</Link>
                <Link to="/about" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-400 text-sm">About Us</Link>
                <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-400 text-sm">Contact</Link>
                <Link to="/inquiry" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-400 text-sm">Service Inquiry</Link>
              </div>
              <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="text-capri-blue font-bold uppercase tracking-[0.2em] text-center pt-8">Home</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

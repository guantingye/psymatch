// src/components/Navbar.jsx

import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Button } from './UI.jsx';
import { motion, AnimatePresence } from 'framer-motion';
import { CiViewList, CiStethoscope, CiGrid31, CiMenuBurger } from 'react-icons/ci';
import { HiOutlineX } from 'react-icons/hi';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { to: '/therapists', label: '找心理師', icon: CiViewList },
    { to: '/assessment', label: '量表推薦', icon: CiStethoscope },
    { to: '/dashboard', label: '心理師後台', icon: CiGrid31 }
  ];

  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-30 border-b border-gray-100">
      <nav className="mx-auto max-w-6xl px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="font-bold text-primary text-xl flex items-center gap-2 hover:opacity-80 transition">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <CiStethoscope className="w-5 h-5 text-white" />
          </div>
          PsychMatch
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-1 items-center">
          {navLinks.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                  isActive 
                    ? 'bg-primary/10 text-primary font-semibold' 
                    : 'text-gray-600 hover:bg-gray-100 hover:text-primary'
                }`
              }
            >
              <link.icon className="w-5 h-5" />
              {link.label}
            </NavLink>
          ))}
          <div className="ml-2">
            <Button size="sm">登入 / 註冊</Button>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-gray-600 hover:text-primary hover:bg-gray-100 rounded-lg transition"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <HiOutlineX className="w-6 h-6" />
          ) : (
            <CiMenuBurger className="w-6 h-6" />
          )}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-2">
              {navLinks.map(link => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                      isActive
                        ? 'bg-primary/10 text-primary font-semibold'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`
                  }
                >
                  <link.icon className="w-5 h-5" />
                  {link.label}
                </NavLink>
              ))}
              <Button className="w-full mt-2">登入 / 註冊</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
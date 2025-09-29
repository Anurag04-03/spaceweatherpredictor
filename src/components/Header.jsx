import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Satellite } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/dashboard', label: 'Dashboard' },
    { path: '/education', label: 'Education' },
    { path: '/simulation', label: 'Simulation' },
    { path: '/team', label: 'Team' },
    { path: '/roadmap', label: 'Roadmap' }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className="dark-header">
      <Link to="/" className="flex items-center gap-3">
        <Satellite className="w-8 h-8 text-brand-primary" />
        <span className="heading-2 text-brand-primary">COSMIC SHIELD</span>
      </Link>

      {/* Desktop Navigation */}
      <nav className="dark-nav hidden md:flex">
        {navLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`dark-nav-link ${
              isActive(link.path) ? 'active text-brand-primary' : ''
            }`}
          >
            {link.label}
          </Link>
        ))}
        {/* <button className="btn-primary ml-6">
          Get Alerts
        </button> */}
      </nav>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-text-primary"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-bg-primary border-t border-border-subtle md:hidden">
          <nav className="flex flex-col p-6 gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`dark-nav-link ${
                  isActive(link.path) ? 'active text-brand-primary' : ''
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            {/* <button className="btn-primary mt-4 w-full">
              Get Alerts
            </button> */}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
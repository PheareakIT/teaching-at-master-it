
import React, { useState } from 'react';
import { Link, NavLink } from 'react-router';
import { ChevronDown, Search, Menu, Globe } from 'lucide-react';

function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `flex items-center h-full px-4 text-[15px] font-medium transition-colors duration-300 hover:text-cyan-400 relative group ${
      isActive ? 'text-cyan-400' : 'text-slate-300'
    }`;

  return (
    <header className="sticky top-0 z-50 w-full bg-slate-900/95 backdrop-blur-sm border-b border-slate-800 text-slate-200 shadow-sm">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Section */}
          <Link to="/" className="shrink-0 flex items-center gap-3 cursor-pointer">
            <div className="text-2xl font-bold tracking-wide flex items-center gap-1 text-white">
              <div className="w-8 h-8 rounded-lg bg-cyan-400 flex items-center justify-center text-slate-900 font-black mr-1">
                <Link to="/admin">P</Link>
              </div>
              Pheareak<span className="text-cyan-400">Dev</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center h-full">
            <ul className="flex h-full space-x-1">
              <li className="h-full">
                <NavLink to="/" className={linkClass}>
                  Home
                </NavLink>
              </li>
              
              <li className="h-full relative group">
                <button className="flex items-center h-full px-4 text-[15px] font-medium transition-colors duration-300 hover:text-cyan-400 text-slate-300 focus:outline-none cursor-pointer">
                  Content
                  <ChevronDown className="w-4 h-4 ml-1 transition-transform duration-300 group-hover:rotate-180" />
                </button>
                {/* Dropdown Menu */}
                <div className="absolute top-full left-0 w-56 bg-slate-800 text-slate-200 shadow-xl rounded-b-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 border border-slate-700 border-t-0">
                  <div className="h-[2px] w-full bg-cyan-400 absolute top-0 left-0"></div>
                  <ul className="py-2">
                    <li>
                      <NavLink to="/content" className="block px-5 py-2.5 text-sm font-medium hover:bg-slate-700 hover:text-cyan-400 transition-colors">
                        Web Development
                      </NavLink>
                    </li>
                    <li>
                      <NavLink to="/content" className="block px-5 py-2.5 text-sm font-medium hover:bg-slate-700 hover:text-cyan-400 transition-colors">
                        Mobile Apps
                      </NavLink>
                    </li>
                    <li>
                      <NavLink to="/content" className="block px-5 py-2.5 text-sm font-medium hover:bg-slate-700 hover:text-cyan-400 transition-colors">
                        UI/UX Design
                      </NavLink>
                    </li>
                  </ul>
                </div>
              </li>

              <li className="h-full">
                <NavLink to="/course" className={linkClass}>
                  Course
                </NavLink>
              </li>

              <li className="h-full">
                <NavLink to="/about" className={linkClass}>
                  About
                </NavLink>
              </li>

              <li className="h-full">
                <NavLink to="/contact" className={linkClass}>
                  Contact
                </NavLink>
              </li>
            </ul>
          </nav>

          {/* Right Action Icons */}
          <div className="hidden lg:flex items-center space-x-2">
            <button className="p-2 text-slate-400 hover:text-cyan-400 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer" aria-label="Search">
              <Search className="w-5 h-5" />
            </button>
            <button className="p-2 text-slate-400 hover:text-cyan-400 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5" aria-label="Language">
              <Globe className="w-5 h-5" />
              <span className="font-semibold text-xs">EN</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-slate-400 hover:text-cyan-400 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      <div 
        className={`lg:hidden bg-slate-900 border-t border-slate-800 shadow-xl overflow-hidden transition-all duration-300 ease-in-out ${
          isMobileMenuOpen ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <ul className="flex flex-col py-2">
          <li>
            <NavLink to="/" className="block px-6 py-3 text-sm font-medium hover:bg-slate-800 hover:text-cyan-400 border-b border-slate-800 transition-colors">Home</NavLink>
          </li>
          <li>
            <NavLink to="/content" className="block px-6 py-3 text-sm font-medium hover:bg-slate-800 hover:text-cyan-400 border-b border-slate-800 transition-colors">Content</NavLink>
          </li>
          <li>
            <NavLink to="/course" className="block px-6 py-3 text-sm font-medium hover:bg-slate-800 hover:text-cyan-400 border-b border-slate-800 transition-colors">Course</NavLink>
          </li>
          <li>
            <NavLink to="/about" className="block px-6 py-3 text-sm font-medium hover:bg-slate-800 hover:text-cyan-400 border-b border-slate-800 transition-colors">About</NavLink>
          </li>
          <li>
            <NavLink to="/contact" className="block px-6 py-3 text-sm font-medium hover:bg-slate-800 hover:text-cyan-400 transition-colors">Contact</NavLink>
          </li>
        </ul>
      </div>
    </header>
  );
}

export default Header;


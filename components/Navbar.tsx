import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Zap, Menu, X, Globe, Share2, HelpCircle } from 'lucide-react';

const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleShare = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(() => {
      // Clean modern alert feedback could be replaced with a toast later
      alert('Link copied to clipboard!');
    });
    setIsMobileMenuOpen(false);
  };

  const handleLanguage = () => {
    alert('Only English is currently supported.');
    setIsMobileMenuOpen(false);
  };

  const handleFAQ = () => {
    setIsMobileMenuOpen(false);
    const scroll = () => {
      const element = document.getElementById('faq');
      if (element) element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(scroll, 150);
    } else {
      scroll();
    }
  };

  return (
    <>
      <nav className="sticky top-0 w-full py-4 px-6 md:px-12 flex items-center justify-between z-50 bg-slate-950/40 backdrop-blur-md border-b border-slate-900/80 transition-all duration-300">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 text-white group relative z-50">
          <div className="p-1.5 rounded-xl bg-gradient-to-br from-cyan-500/10 to-indigo-500/10 border border-cyan-500/20 group-hover:border-cyan-400/40 transition-colors duration-300">
            <Zap className="w-5 h-5 text-cyan-400 fill-cyan-400/10 group-hover:scale-110 transition-transform duration-300" />
          </div>
          <span className="text-lg font-bold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
            Simple<span className="text-cyan-400">PDF</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
          <Link to="/" className="relative text-slate-300 hover:text-white py-1 transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-cyan-400 hover:after:w-full after:transition-all after:duration-300">
            Home
          </Link>
          <Link to="/tools" className="relative text-slate-300 hover:text-white py-1 transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-cyan-400 hover:after:w-full after:transition-all after:duration-300">
            Tools
          </Link>
          
          <div className="h-4 w-[1px] bg-slate-800" /> {/* Divider */}

          <button onClick={handleLanguage} className="flex items-center gap-1.5 hover:text-white transition-colors duration-200">
            <Globe className="w-4 h-4 text-slate-500" />
            Language
          </button>
          <button onClick={handleShare} className="flex items-center gap-1.5 hover:text-white transition-colors duration-200">
            <Share2 className="w-4 h-4 text-slate-500" />
            Share
          </button>
          <button onClick={handleFAQ} className="flex items-center gap-1.5 hover:text-white transition-colors duration-200">
            <HelpCircle className="w-4 h-4 text-slate-500" />
            FAQ
          </button>
        </div>

        {/* Desktop CTA Button */}
        <div className="hidden md:block">
          <button
            onClick={() => navigate('/tools')}
            className="relative px-5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 text-sm font-semibold transition-all duration-300 hover:text-white hover:border-slate-700 hover:shadow-[0_0_25px_rgba(34,211,238,0.15)] active:scale-[0.98]"
          >
            Get Started
          </button>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 rounded-xl bg-slate-900/60 border border-slate-800 text-slate-400 hover:text-white focus:outline-none z-50"
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden bg-slate-950/95 backdrop-blur-lg animate-fade-in">
          <div className="flex flex-col h-full pt-28 px-6 pb-8 justify-between">
            <div className="flex flex-col gap-5 text-lg font-medium">
              <Link 
                to="/" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full py-3 border-b border-slate-900 text-slate-200 hover:text-white"
              >
                Home
              </Link>
              <Link 
                to="/tools" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full py-3 border-b border-slate-900 text-slate-200 hover:text-white"
              >
                Tools
              </Link>
              <button 
                onClick={handleLanguage}
                className="flex items-center gap-3 w-full py-3 border-b border-slate-900 text-left text-slate-300 hover:text-white"
              >
                <Globe className="w-5 h-5 text-slate-500" /> Language
              </button>
              <button 
                onClick={handleShare}
                className="flex items-center gap-3 w-full py-3 border-b border-slate-900 text-left text-slate-300 hover:text-white"
              >
                <Share2 className="w-5 h-5 text-slate-500" /> Share Website
              </button>
              <button 
                onClick={handleFAQ}
                className="flex items-center gap-3 w-full py-3 text-left text-slate-300 hover:text-white"
              >
                <HelpCircle className="w-5 h-5 text-slate-500" /> Help & FAQ
              </button>
            </div>

            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                navigate('/tools');
              }}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-semibold text-center shadow-lg shadow-cyan-500/10 active:opacity-90 transition-opacity"
            >
              Get Started Free
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;

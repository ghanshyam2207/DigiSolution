import { useState, useEffect } from 'react';
import { Layers, Menu, X, ArrowUpRight } from 'lucide-react';

export default function Navbar({ onOpenContact }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToSection = (id) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      // Offset for sticky header
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
        isScrolled 
          ? 'py-4 bg-slate-950/70 border-b border-slate-900/50 backdrop-blur-md' 
          : 'py-6 bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a 
          href="#" 
          className="flex items-center gap-2.5 text-2xl font-black tracking-tight text-white hover:text-cyan-400 transition-colors"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.4)]">
            <Layers className="w-5 h-5 text-white" />
          </div>
          <span className="bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
            Digi<span className="text-cyan-400">Solution</span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8">
          {[
            { name: 'Services', id: 'services' },
            { name: 'Our Journey', id: 'journey' },
            { name: 'Why Us', id: 'why-us' }
          ].map((item) => (
            <button
              key={item.name}
              onClick={() => handleScrollToSection(item.id)}
              className="text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors duration-300 py-1.5 relative group cursor-none"
            >
              {item.name}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-500 to-indigo-500 group-hover:w-full transition-all duration-300" />
            </button>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={onOpenContact}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-slate-900 border border-slate-800 hover:border-cyan-500/50 hover:bg-slate-950 text-slate-200 transition-all duration-300 hover:shadow-[0_0_15px_rgba(6,182,212,0.15)] group cursor-none"
          >
            Get in Touch
            <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-400 transition-colors" />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 rounded-lg bg-slate-900/60 border border-slate-800 text-slate-300 hover:text-white"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[77px] bg-slate-950/95 border-b border-slate-900 backdrop-blur-xl animate-fade-in z-30">
          <div className="flex flex-col p-6 space-y-4">
            {[
              { name: 'Services', id: 'services' },
              { name: 'Our Journey', id: 'journey' },
              { name: 'Why Us', id: 'why-us' }
            ].map((item) => (
              <button
                key={item.name}
                onClick={() => handleScrollToSection(item.id)}
                className="text-left text-lg font-medium text-slate-300 hover:text-cyan-400 transition-colors py-2 border-b border-slate-900"
              >
                {item.name}
              </button>
            ))}
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenContact();
              }}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-md font-bold bg-gradient-to-r from-cyan-500 to-indigo-600 text-white mt-4"
            >
              Get in Touch
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

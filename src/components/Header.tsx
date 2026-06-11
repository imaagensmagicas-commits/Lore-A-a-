import { useState, useEffect } from 'react';
import { Menu, X, Zap } from 'lucide-react';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Soluções', href: '#solucoes' },
    { label: 'Simulador de Luz', href: '#simulador' },
    { label: 'Calculadora de Economia', href: '#calculadora' },
    { label: 'Contato', href: '#contato' },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#05070a]/90 border-b border-slate-800/80 backdrop-blur-md py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo matching the Sleek design aesthetic */}
        <a href="#" className="flex items-center gap-2 text-white group cursor-pointer">
          <div className="w-8 h-8 bg-gradient-to-tr from-yellow-400 to-yellow-200 rounded-sm rotate-45 flex items-center justify-center transition-transform group-hover:scale-110 duration-300">
            <div className="w-4 h-4 bg-[#05070a] rounded-sm flex items-center justify-center">
              <Zap className="w-2.5 h-2.5 text-yellow-400" />
            </div>
          </div>
          <span className="text-xl font-bold tracking-tighter uppercase font-sans">
            Lúmen<span className="text-yellow-400">Solis</span>
          </span>
        </a>

        {/* Desktop Navigation with high tracking Sleek aesthetic */}
        <nav className="hidden md:flex items-center gap-10">
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-[11px] font-bold text-slate-400 hover:text-white uppercase tracking-widest transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-yellow-400 after:transition-all hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Call to action header with rounded-full Sleek design */}
        <div className="hidden md:flex items-center">
          <a
            href="#contato"
            className="px-6 py-2.5 border border-slate-700 bg-transparent text-white rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-black hover:border-white transition-all cursor-pointer"
          >
            Fale Conosco
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-slate-300 hover:text-white bg-white/5 border border-white/10 rounded-lg cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-5 h-5 text-white" /> : <Menu className="w-5 h-5 text-white" />}
        </button>
      </div>

      {/* Mobile Drawer menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[65px] bg-[#05070a] border-b border-slate-850 p-6 backdrop-blur-xl animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col gap-4">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-bold text-slate-400 hover:text-white uppercase tracking-widest border-b border-slate-800 pb-2 transition-all"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contato"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 w-full text-center py-3 bg-yellow-400 text-black font-bold uppercase tracking-widest text-xs rounded-xl shadow-lg shadow-yellow-400/10"
            >
              Falar com Engenheiro
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

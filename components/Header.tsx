
import React from 'react';
import { Car, Phone } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-2">
            <div className="bg-yellow-400 p-2 rounded-lg">
              <Car className="text-black w-6 h-6" />
            </div>
            <div>
              <span className="text-xl font-black tracking-tighter text-white uppercase italic">
                Express<span className="text-yellow-400">WP</span>
              </span>
              <p className="text-[10px] text-yellow-400 font-bold uppercase tracking-widest -mt-1">
                Corridas Premium
              </p>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8 text-sm font-semibold uppercase tracking-wider">
            <a href="#" className="hover:text-yellow-400 transition-colors">Início</a>
            <a href="#agendamento" className="hover:text-yellow-400 transition-colors">Agendar</a>
            <a href="#servicos" className="hover:text-yellow-400 transition-colors">Serviços</a>
          </nav>

          <a 
            href="https://wa.me/5531981045640" 
            className="flex items-center gap-2 bg-yellow-400 text-black px-5 py-2.5 rounded-full font-bold hover:bg-yellow-300 transition-all transform hover:scale-105"
          >
            <Phone size={18} />
            <span className="hidden sm:inline">(31) 98104-5640</span>
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;

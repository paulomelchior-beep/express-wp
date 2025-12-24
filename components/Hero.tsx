
import React from 'react';
import { ChevronRight, ShieldCheck, MapPin, Clock } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative overflow-hidden pt-20 pb-24 lg:pt-32 lg:pb-40">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/id/183/1920/1080?grayscale" 
          alt="Luxury Car background" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-400/10 border border-yellow-400/20 text-yellow-400 text-sm font-bold uppercase tracking-widest mb-6 animate-pulse">
          <ShieldCheck size={16} />
          <span>Transporte Seguro & Confiável</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-tight tracking-tight mb-8">
          EXPERIÊNCIA <br /> 
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">PREMIUM</span> EM CADA KM
        </h1>
        
        <p className="max-w-2xl mx-auto text-zinc-400 text-lg md:text-xl mb-10">
          Viaje com classe, conforto e a pontualidade que você merece. O ExpressWP conecta você aos melhores destinos com atendimento executivo.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="#agendamento" 
            className="group flex items-center justify-center gap-2 bg-yellow-400 text-black px-8 py-4 rounded-xl font-bold text-lg hover:bg-yellow-300 transition-all shadow-lg shadow-yellow-400/20"
          >
            Solicitar Agora
            <ChevronRight className="group-hover:translate-x-1 transition-transform" />
          </a>
          <div className="flex items-center justify-center gap-6 text-zinc-400 mt-6 sm:mt-0">
            <div className="flex items-center gap-2">
              <Clock size={20} className="text-yellow-400" />
              <span>24/7 Ativo</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={20} className="text-yellow-400" />
              <span>BH e Região</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;

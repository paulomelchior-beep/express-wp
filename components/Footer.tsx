
import React from 'react';
import { Car, Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-yellow-400 p-2 rounded-lg">
                <Car className="text-black w-6 h-6" />
              </div>
              <span className="text-2xl font-black text-white italic">
                Express<span className="text-yellow-400">WP</span>
              </span>
            </div>
            <p className="text-zinc-500 text-sm leading-relaxed">
              O seu transporte executivo premium em Belo Horizonte e Região. Conforto, segurança e pontualidade em cada viagem.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-zinc-900 rounded-lg hover:bg-yellow-400 hover:text-black transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="p-2 bg-zinc-900 rounded-lg hover:bg-yellow-400 hover:text-black transition-all">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Links Úteis</h4>
            <ul className="space-y-4 text-zinc-500 text-sm">
              <li><a href="#" className="hover:text-yellow-400 transition-colors">Início</a></li>
              <li><a href="#agendamento" className="hover:text-yellow-400 transition-colors">Fazer Agendamento</a></li>
              <li><a href="#servicos" className="hover:text-yellow-400 transition-colors">Nossos Diferenciais</a></li>
              <li><a href="#" className="hover:text-yellow-400 transition-colors">Termos de Serviço</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Contato</h4>
            <ul className="space-y-4 text-zinc-500 text-sm">
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-yellow-400" />
                (31) 98104-5640
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-yellow-400" />
                contato@expresswp.com
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={16} className="text-yellow-400" />
                Belo Horizonte, MG
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Horário de Atendimento</h4>
            <div className="bg-zinc-900/50 p-4 rounded-xl border border-zinc-800">
              <p className="text-zinc-400 text-xs font-medium mb-1">Central de Agendamento:</p>
              <p className="text-white font-bold">Todos os dias: 06h - 23h</p>
              <p className="text-zinc-400 text-xs font-medium mt-4 mb-1">Corridas agendadas:</p>
              <p className="text-white font-bold">24 horas / 7 dias</p>
            </div>
          </div>
        </div>

        <div className="border-t border-zinc-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-zinc-600 text-xs uppercase tracking-widest">
          <p>© 2024 EXPRESSWP CORRIDAS PREMIUM. TODOS OS DIREITOS RESERVADOS.</p>
          <p>DESIGNED FOR EXCELLENCE</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

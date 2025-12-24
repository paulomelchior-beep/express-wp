
import React from 'react';
import { Star, Shield, Car, UserCheck, Smartphone, Zap } from 'lucide-react';

const FeatureCard: React.FC<{ icon: React.ReactNode, title: string, desc: string }> = ({ icon, title, desc }) => (
  <div className="p-8 bg-zinc-900 border border-zinc-800 rounded-2xl hover:border-yellow-400/50 transition-all group">
    <div className="w-14 h-14 bg-yellow-400/10 flex items-center justify-center text-yellow-400 rounded-xl mb-6 group-hover:scale-110 transition-transform">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-3">{title}</h3>
    <p className="text-zinc-400 leading-relaxed">{desc}</p>
  </div>
);

const Features: React.FC = () => {
  return (
    <section id="servicos" className="py-24 px-4 md:px-8 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black mb-6">POR QUE ESCOLHER A <span className="text-yellow-400">EXPRESSWP?</span></h2>
          <div className="w-24 h-1 bg-yellow-400 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <FeatureCard 
            icon={<Car size={32} />}
            title="Frota Executiva"
            desc="Veículos novos, higienizados e de alto padrão para garantir o seu conforto durante todo o trajeto."
          />
          <FeatureCard 
            icon={<Shield size={32} />}
            title="Segurança Total"
            desc="Motoristas rigorosamente selecionados e treinados para oferecer uma condução defensiva e segura."
          />
          <FeatureCard 
            icon={<Zap size={32} />}
            title="Agilidade Digital"
            desc="Agendamento rápido via WhatsApp com cotações transparentes e sem taxas ocultas."
          />
          <FeatureCard 
            icon={<Star size={32} />}
            title="Atendimento VIP"
            desc="Tratamento personalizado desde a recepção até o desembarque final no seu destino."
          />
          <FeatureCard 
            icon={<UserCheck size={32} />}
            title="Profissionalismo"
            desc="Motoristas trajados adequadamente e conhecedores das melhores rotas da região metropolitana."
          />
          <FeatureCard 
            icon={<Smartphone size={32} />}
            title="Suporte 24h"
            desc="Nossa central de atendimento via WhatsApp está sempre pronta para ajudar você em qualquer horário."
          />
        </div>
      </div>
    </section>
  );
};

export default Features;

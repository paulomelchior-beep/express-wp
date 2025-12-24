
import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import BookingForm from './components/BookingForm';
import Features from './components/Features';
import Footer from './components/Footer';
import { BookingFormData } from './types';

const App: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleBookingSubmit = (data: BookingFormData) => {
    setIsSubmitting(true);
    
    // Format the message for WhatsApp
    const message = `Olá! Gostaria de solicitar uma cotação para corrida Premium ExpressWP:%0A%0A` +
      `👤 *Nome:* ${data.nome}%0A` +
      `📞 *Telefone:* ${data.telefone}%0A` +
      `📍 *Origem:* ${data.origem}%0A` +
      `🏁 *Destino:* ${data.destino}%0A` +
      `📅 *Data:* ${data.data}%0A` +
      `⏰ *Hora:* ${data.hora}%0A%0A` +
      `Por favor, aguardo os valores da corrida.`;

    const whatsappNumber = "5531981045640";
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

    // Redirect to WhatsApp
    window.open(whatsappUrl, '_blank');
    
    setTimeout(() => {
      setIsSubmitting(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-zinc-950 text-white selection:bg-yellow-400 selection:text-black">
      <Header />
      
      <main className="flex-grow">
        <Hero />
        
        <section id="agendamento" className="py-20 px-4 md:px-8 bg-zinc-900/50">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-extrabold text-yellow-400">
                Reserve Sua <br />Próxima Viagem
              </h2>
              <p className="text-zinc-400 text-lg leading-relaxed">
                Preencha os detalhes e receba uma cotação personalizada instantaneamente via WhatsApp. Nosso serviço premium garante conforto, segurança e pontualidade.
              </p>
              
              <div className="space-y-4 pt-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-yellow-400/10 flex items-center justify-center text-yellow-400 border border-yellow-400/20">
                    <span className="font-bold">1</span>
                  </div>
                  <p className="font-medium">Preencha o formulário ao lado</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-yellow-400/10 flex items-center justify-center text-yellow-400 border border-yellow-400/20">
                    <span className="font-bold">2</span>
                  </div>
                  <p className="font-medium">Confirme o envio no seu WhatsApp</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-yellow-400/10 flex items-center justify-center text-yellow-400 border border-yellow-400/20">
                    <span className="font-bold">3</span>
                  </div>
                  <p className="font-medium">Receba valores e finalize o agendamento</p>
                </div>
              </div>
            </div>
            
            <div className="bg-zinc-950 p-6 md:p-8 rounded-2xl border border-zinc-800 shadow-2xl">
              <BookingForm onSubmit={handleBookingSubmit} isLoading={isSubmitting} />
            </div>
          </div>
        </section>

        <Features />
      </main>

      <Footer />
    </div>
  );
};

export default App;


import React from 'react';
import { Send, User, Phone, MapPin, Flag, Calendar, Clock } from 'lucide-react';
import { BookingFormData } from '../types';

interface BookingFormProps {
  onSubmit: (data: BookingFormData) => void;
  isLoading: boolean;
}

const BookingForm: React.FC<BookingFormProps> = ({ onSubmit, isLoading }) => {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data: BookingFormData = {
      nome: formData.get('nome') as string,
      telefone: formData.get('telefone') as string,
      origem: formData.get('origem') as string,
      destino: formData.get('destino') as string,
      data: formData.get('data') as string,
      hora: formData.get('hora') as string,
    };
    onSubmit(data);
  };

  const inputClasses = "w-full bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all placeholder:text-zinc-600";
  const labelClasses = "block text-sm font-bold text-zinc-400 mb-1 uppercase tracking-wider flex items-center gap-2";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className={labelClasses}>
            <User size={14} className="text-yellow-400" /> Nome Completo
          </label>
          <input 
            required 
            type="text" 
            name="nome" 
            placeholder="Ex: João Silva" 
            className={inputClasses} 
          />
        </div>
        <div>
          <label className={labelClasses}>
            <Phone size={14} className="text-yellow-400" /> Telefone / WhatsApp
          </label>
          <input 
            required 
            type="tel" 
            name="telefone" 
            placeholder="(31) 99999-9999" 
            className={inputClasses} 
          />
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label className={labelClasses}>
            <MapPin size={14} className="text-yellow-400" /> Local de Origem
          </label>
          <input 
            required 
            type="text" 
            name="origem" 
            placeholder="Endereço, Aeroporto ou Ponto de referência" 
            className={inputClasses} 
          />
        </div>
        <div>
          <label className={labelClasses}>
            <Flag size={14} className="text-yellow-400" /> Local de Destino
          </label>
          <input 
            required 
            type="text" 
            name="destino" 
            placeholder="Endereço de destino final" 
            className={inputClasses} 
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-5">
        <div>
          <label className={labelClasses}>
            <Calendar size={14} className="text-yellow-400" /> Data
          </label>
          <input 
            required 
            type="date" 
            name="data" 
            className={inputClasses} 
          />
        </div>
        <div>
          <label className={labelClasses}>
            <Clock size={14} className="text-yellow-400" /> Horário
          </label>
          <input 
            required 
            type="time" 
            name="hora" 
            className={inputClasses} 
          />
        </div>
      </div>

      <button 
        type="submit" 
        disabled={isLoading}
        className="w-full flex items-center justify-center gap-3 bg-yellow-400 text-black py-4 rounded-xl font-black text-lg hover:bg-yellow-300 transition-all shadow-xl shadow-yellow-400/10 disabled:opacity-70 disabled:cursor-not-allowed group uppercase tracking-widest mt-6"
      >
        {isLoading ? (
          <div className="w-6 h-6 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
        ) : (
          <>
            <Send size={20} />
            Solicitar Cotação
          </>
        )}
      </button>
      
      <p className="text-center text-xs text-zinc-500 font-medium italic">
        *Ao clicar, você será redirecionado para o WhatsApp da nossa central.
      </p>
    </form>
  );
};

export default BookingForm;

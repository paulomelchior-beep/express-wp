
import React from 'react';

export interface BookingFormData {
  nome: string;
  telefone: string;
  origem: string;
  destino: string;
  data: string;
  hora: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: React.ReactNode;
}
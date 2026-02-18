
import React from 'react';

export const THEME = {
  primary: '#ffd600', // Yellow
  secondary: '#000000', // Black
  accent: '#28a745', // Green
  danger: '#dc3545', // Red
};

export const STATUS_CONFIG: Record<string, { bg: string; text: string; icon: string }> = {
  "Aberta": { bg: "bg-yellow-100", text: "text-yellow-800", icon: "fa-folder-open" },
  "Aguardando aprovação": { bg: "bg-orange-100", text: "text-orange-800", icon: "fa-hourglass-half" },
  "Em avaliação": { bg: "bg-blue-100", text: "text-blue-800", icon: "fa-search" },
  "Em serviço": { bg: "bg-cyan-100", text: "text-cyan-800", icon: "fa-tools" },
  "Aguardando peças": { bg: "bg-purple-100", text: "text-purple-800", icon: "fa-box-open" },
  "Finalizada": { bg: "bg-green-100", text: "text-green-800", icon: "fa-check-double" },
  "Finalizado e não pago": { bg: "bg-red-100", text: "text-red-800", icon: "fa-money-bill-wave" },
  "Pago": { bg: "bg-emerald-100", text: "text-emerald-800", icon: "fa-hand-holding-dollar" },
  "Cancelada": { bg: "bg-gray-100", text: "text-gray-800", icon: "fa-times-circle" },
};

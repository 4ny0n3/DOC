
import React, { useState } from 'react';
import { Appointment } from '../types';

interface AgendaProps {
  appointments: Appointment[];
  setAppointments: React.Dispatch<React.SetStateAction<Appointment[]>>;
}

const Agenda: React.FC<AgendaProps> = ({ appointments, setAppointments }) => {
  const [newApp, setNewApp] = useState<Partial<Appointment>>({ 
    data: new Date().toISOString().split('T')[0],
    hora: '08:00',
    tipo: 'Revisão',
    titulo: '',
    obs: ''
  });

  const addAppointment = () => {
    if (!newApp.titulo || !newApp.data) return alert("Título e data são obrigatórios");
    const app: Appointment = { 
        ...newApp as Appointment, 
        id: Date.now().toString() 
    };
    setAppointments(prev => [...prev, app].sort((a,b) => (a.data + a.hora).localeCompare(b.data + b.hora)));
    setNewApp({ ...newApp, titulo: '', obs: '' });
  };

  const deleteApp = (id: string) => {
    if (confirm("Remover este compromisso?")) {
      setAppointments(prev => prev.filter(a => a.id !== id));
    }
  };

  const groupedAppointments = appointments.reduce((acc, app) => {
    if (!acc[app.data]) acc[app.data] = [];
    acc[app.data].push(app);
    return acc;
  }, {} as Record<string, Appointment[]>);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
       <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 h-fit space-y-4">
          <h3 className="font-black text-gray-800 flex items-center space-x-2 uppercase text-xs tracking-widest">
            <i className="fas fa-calendar-plus text-yellow-500"></i>
            <span>Agendar Compromisso</span>
          </h3>
          <div className="space-y-4">
             <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                   <label className="text-[10px] font-black text-gray-700 uppercase tracking-wider">Data</label>
                   <input type="date" value={newApp.data} onChange={e => setNewApp({...newApp, data: e.target.value})} className="w-full p-2 border border-gray-300 rounded text-sm font-bold text-gray-900" />
                </div>
                <div className="space-y-1">
                   <label className="text-[10px] font-black text-gray-700 uppercase tracking-wider">Horário</label>
                   <input type="time" value={newApp.hora} onChange={e => setNewApp({...newApp, hora: e.target.value})} className="w-full p-2 border border-gray-300 rounded text-sm font-bold text-gray-900" />
                </div>
             </div>
             <div className="space-y-1">
                <label className="text-[10px] font-black text-gray-700 uppercase tracking-wider">Título do Compromisso</label>
                <input type="text" placeholder="Ex: Entrega VW Golf" value={newApp.titulo} onChange={e => setNewApp({...newApp, titulo: e.target.value})} className="w-full p-2 border border-gray-300 rounded text-sm font-medium text-gray-900" />
             </div>
             <div className="space-y-1">
                <label className="text-[10px] font-black text-gray-700 uppercase tracking-wider">Tipo</label>
                <select value={newApp.tipo} onChange={e => setNewApp({...newApp, tipo: e.target.value})} className="w-full p-2 border border-gray-300 rounded text-sm font-bold text-gray-900">
                   <option>Revisão</option>
                   <option>Entrega</option>
                   <option>Orçamento</option>
                   <option>Retirada</option>
                   <option>Outro</option>
                </select>
             </div>
             <div className="space-y-1">
                <label className="text-[10px] font-black text-gray-700 uppercase tracking-wider">Obs / Cliente</label>
                <textarea value={newApp.obs} onChange={e => setNewApp({...newApp, obs: e.target.value})} className="w-full p-2 border border-gray-300 rounded text-sm h-20 font-medium text-gray-900" />
             </div>
             <button onClick={addAppointment} className="w-full py-3 bg-gray-900 text-white font-black uppercase tracking-widest rounded-lg hover:bg-black transition-all active:scale-95 shadow-md">Adicionar à Agenda</button>
          </div>
       </div>

       <div className="lg:col-span-2 space-y-6">
          {Object.keys(groupedAppointments).length === 0 ? (
            <div className="bg-white p-12 rounded-xl border border-dashed border-gray-300 text-center text-gray-500 italic font-medium">
               Nenhum compromisso agendado para o futuro.
            </div>
          ) : (
            Object.keys(groupedAppointments).sort().map(date => (
              <div key={date} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                 <div className="bg-gray-50 px-4 py-2 border-b flex items-center space-x-2">
                    <i className="fas fa-calendar-day text-gray-600"></i>
                    <span className="font-black text-sm text-gray-800 uppercase tracking-tight">{new Date(date + 'T00:00:00').toLocaleDateString('pt-BR', { dateStyle: 'long' })}</span>
                 </div>
                 <div className="divide-y divide-gray-100">
                   {groupedAppointments[date].map(app => (
                     <div key={app.id} className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                        <div className="flex items-center space-x-6">
                           <div className="w-20 text-center bg-gray-50 rounded p-1 border border-gray-100">
                              <span className="block font-black text-gray-900 text-lg leading-none">{app.hora}</span>
                              <span className="block text-[10px] font-black text-gray-600 uppercase mt-1">{app.tipo}</span>
                           </div>
                           <div className="border-l border-gray-200 pl-6">
                              <p className="font-bold text-gray-900 text-base">{app.titulo}</p>
                              {app.obs && <p className="text-sm text-gray-700 font-medium mt-1">{app.obs}</p>}
                           </div>
                        </div>
                        <button onClick={() => deleteApp(app.id)} className="text-gray-400 hover:text-red-500 transition-colors p-3 active:scale-90">
                           <i className="fas fa-trash-alt"></i>
                        </button>
                     </div>
                   ))}
                 </div>
              </div>
            ))
          )}
       </div>
    </div>
  );
};

export default Agenda;

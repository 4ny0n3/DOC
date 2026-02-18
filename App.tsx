
import React, { useState, useEffect, useCallback } from 'react';
import { OSStatus, ServiceOrder, Part, Service, Appointment, CashTransaction } from './types';
import { THEME, STATUS_CONFIG } from './constants';
import Dashboard from './components/Dashboard';
import Inventory from './components/Inventory';
import OSForm from './components/OSForm';
import OSList from './components/OSList';
import Agenda from './components/Agenda';
import CashFlow from './components/CashFlow';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [orders, setOrders] = useState<ServiceOrder[]>(() => {
    const saved = localStorage.getItem('ordens');
    return saved ? JSON.parse(saved) : [];
  });
  const [parts, setParts] = useState<Part[]>(() => {
    const saved = localStorage.getItem('db_pecas');
    return saved ? JSON.parse(saved) : [];
  });
  const [services, setServices] = useState<Service[]>(() => {
    const saved = localStorage.getItem('db_servicos');
    return saved ? JSON.parse(saved) : [];
  });
  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    const saved = localStorage.getItem('agenda');
    return saved ? JSON.parse(saved) : [];
  });
  const [filterStatus, setFilterStatus] = useState<OSStatus | null>(null);

  useEffect(() => {
    localStorage.setItem('ordens', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('db_pecas', JSON.stringify(parts));
  }, [parts]);

  useEffect(() => {
    localStorage.setItem('db_servicos', JSON.stringify(services));
  }, [services]);

  useEffect(() => {
    localStorage.setItem('agenda', JSON.stringify(appointments));
  }, [appointments]);

  const addOrder = (order: ServiceOrder) => {
    setOrders(prev => [order, ...prev]);
    setActiveTab('orders');
  };

  const updateOrderStatus = (id: number, status: OSStatus) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
  };

  const navItems = [
    { id: 'dashboard', label: 'Painel', icon: 'fa-chart-line' },
    { id: 'os-new', label: 'Nova O.S.', icon: 'fa-plus-circle' },
    { id: 'orders', label: 'Ordens de Serviço', icon: 'fa-file-invoice' },
    { id: 'inventory', label: 'Estoque & Serviços', icon: 'fa-boxes-stacked' },
    { id: 'agenda', label: 'Agenda', icon: 'fa-calendar-alt' },
    { id: 'cashflow', label: 'Fluxo de Caixa', icon: 'fa-dollar-sign' },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gray-100">
      {/* Sidebar */}
      <nav className="w-full md:w-64 bg-gray-900 text-white flex-shrink-0">
        <div className="p-6 flex items-center space-x-3 bg-black border-b border-gray-800">
          <div className="w-10 h-10 bg-yellow-400 rounded-lg flex items-center justify-center text-black font-bold text-xl">D</div>
          <div>
            <h1 className="text-lg font-bold leading-none">DOC OFICINA</h1>
            <p className="text-[10px] text-yellow-400 uppercase tracking-widest mt-1">Gestão Automotiva</p>
          </div>
        </div>
        
        <div className="mt-4 px-2 space-y-1">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => { setActiveTab(item.id); setFilterStatus(null); }}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors text-sm font-medium ${
                activeTab === item.id ? 'bg-yellow-400 text-black' : 'text-gray-300 hover:bg-gray-800 hover:text-white'
              }`}
            >
              <i className={`fas ${item.icon} w-5 text-center`}></i>
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        <div className="mt-8 px-4">
          <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3 px-2">Filtros por Status</h3>
          <div className="space-y-1">
            {Object.values(OSStatus).map(status => (
              <button
                key={status}
                onClick={() => { setFilterStatus(status); setActiveTab('orders'); }}
                className={`w-full flex items-center space-x-2 px-3 py-1.5 rounded text-xs transition-colors ${
                  filterStatus === status ? 'bg-gray-800 text-yellow-400' : 'text-gray-300 hover:text-white'
                }`}
              >
                <div className={`w-2 h-2 rounded-full ${STATUS_CONFIG[status].bg.replace('bg-', 'bg-')}`}></div>
                <span>{status}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className="bg-white h-16 border-b border-gray-200 flex items-center justify-between px-6 flex-shrink-0">
          <div className="flex items-center space-x-2 text-gray-600">
            <i className={`fas ${navItems.find(i => i.id === activeTab)?.icon}`}></i>
            <span className="font-semibold text-gray-800">{navItems.find(i => i.id === activeTab)?.label}</span>
          </div>
          <div className="flex items-center space-x-4">
             <div className="flex items-center space-x-2 border-l pl-4 border-gray-200">
                <span className="text-sm font-semibold text-gray-700">Admin DOC</span>
                <div className="w-8 h-8 rounded-full bg-yellow-400 flex items-center justify-center text-xs font-bold text-black border border-yellow-500">A</div>
             </div>
          </div>
        </header>

        <section className="flex-1 overflow-y-auto p-6">
          {activeTab === 'dashboard' && <Dashboard orders={orders} parts={parts} onNavigate={(tab) => setActiveTab(tab)} />}
          {activeTab === 'os-new' && <OSForm parts={parts} services={services} onSubmit={addOrder} onCancel={() => setActiveTab('dashboard')} />}
          {activeTab === 'orders' && <OSList orders={orders} filterStatus={filterStatus} onUpdateStatus={updateOrderStatus} />}
          {activeTab === 'inventory' && <Inventory parts={parts} setParts={setParts} services={services} setServices={setServices} />}
          {activeTab === 'agenda' && <Agenda appointments={appointments} setAppointments={setAppointments} />}
          {activeTab === 'cashflow' && <CashFlow orders={orders} />}
        </section>
      </main>
    </div>
  );
};

export default App;

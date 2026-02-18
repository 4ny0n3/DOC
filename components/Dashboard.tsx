
import React from 'react';
import { ServiceOrder, Part, OSStatus } from '../types';
import { STATUS_CONFIG } from '../constants';

interface DashboardProps {
  orders: ServiceOrder[];
  parts: Part[];
  onNavigate: (tab: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ orders, parts, onNavigate }) => {
  const activeOrders = orders.filter(o => o.status !== OSStatus.FINALIZADA && o.status !== OSStatus.PAGO && o.status !== OSStatus.CANCELADA);
  const revenueTotal = orders.filter(o => o.status === OSStatus.PAGO).reduce((acc, o) => acc + o.total, 0);
  const lowStock = parts.filter(p => p.qtd <= p.qtdMin);

  const stats = [
    { label: 'O.S. Ativas', value: activeOrders.length, icon: 'fa-clipboard-list', color: 'bg-blue-600' },
    { label: 'Receita (Pagas)', value: `R$ ${revenueTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`, icon: 'fa-money-bill-wave', color: 'bg-green-600' },
    { label: 'Estoque Baixo', value: lowStock.length, icon: 'fa-exclamation-triangle', color: 'bg-orange-600' },
    { label: 'Total de O.S.', value: orders.length, icon: 'fa-history', color: 'bg-gray-700' },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
            <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center text-white text-xl shadow-inner`}>
              <i className={`fas ${stat.icon}`}></i>
            </div>
            <div>
              <p className="text-sm font-bold text-gray-600">{stat.label}</p>
              <p className="text-2xl font-black text-gray-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Orders */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
            <h3 className="font-bold text-gray-800">Últimas Atividades</h3>
            <button onClick={() => onNavigate('orders')} className="text-xs text-blue-700 font-bold hover:underline">Ver todas</button>
          </div>
          <div className="divide-y divide-gray-100">
            {orders.length === 0 ? (
              <div className="p-8 text-center text-gray-500 text-sm italic">Nenhuma ordem de serviço registrada.</div>
            ) : (
              orders.slice(0, 5).map(order => (
                <div key={order.id} className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 rounded-full ${STATUS_CONFIG[order.status].bg} flex items-center justify-center ${STATUS_CONFIG[order.status].text}`}>
                      <i className={`fas ${STATUS_CONFIG[order.status].icon}`}></i>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900">{order.cliente.nome || "Avulsa"}</p>
                      <p className="text-xs text-gray-600">O.S. #{order.id} - {order.data}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-black text-gray-900">R$ {order.total.toFixed(2)}</p>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-black uppercase border border-current ${STATUS_CONFIG[order.status].bg} ${STATUS_CONFIG[order.status].text}`}>
                      {order.status}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Inventory Warning */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
            <h3 className="font-bold text-gray-800">Alerta de Peças</h3>
            <button onClick={() => onNavigate('inventory')} className="text-xs text-blue-700 font-bold hover:underline">Ver estoque</button>
          </div>
          <div className="p-4">
             {lowStock.length === 0 ? (
               <div className="p-8 text-center text-green-600">
                 <i className="fas fa-check-circle text-4xl mb-2"></i>
                 <p className="text-sm font-medium">Todo o estoque está em níveis saudáveis.</p>
               </div>
             ) : (
               <div className="space-y-3">
                 {lowStock.slice(0, 5).map(part => (
                   <div key={part.id} className="flex items-center justify-between p-3 bg-orange-50 rounded-lg border border-orange-200">
                     <div>
                       <p className="text-sm font-black text-orange-900">{part.nome}</p>
                       <p className="text-xs text-orange-800 font-medium">{part.cod}</p>
                     </div>
                     <div className="text-right">
                       <p className="text-sm font-black text-red-700">{part.qtd} em estoque</p>
                       <p className="text-[10px] text-orange-700 font-bold uppercase">Mínimo: {part.qtdMin}</p>
                     </div>
                   </div>
                 ))}
                 {lowStock.length > 5 && (
                   <p className="text-xs text-gray-600 text-center font-medium">+ {lowStock.length - 5} outras peças com estoque baixo.</p>
                 )}
               </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

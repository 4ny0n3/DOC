
import React from 'react';
import { ServiceOrder, OSStatus } from '../types';

interface CashFlowProps {
  orders: ServiceOrder[];
}

const CashFlow: React.FC<CashFlowProps> = ({ orders }) => {
  const paidOrders = orders.filter(o => o.status === OSStatus.PAGO);
  
  const totalRevenue = paidOrders.reduce((acc, o) => acc + o.total, 0);
  const totalProfit = paidOrders.reduce((acc, o) => acc + o.lucroTotal, 0);
  const avgTicket = paidOrders.length > 0 ? totalRevenue / paidOrders.length : 0;
  
  // Group by date for "Daily Revenue"
  const dailyStats = paidOrders.reduce((acc, o) => {
    const date = o.data.split(',')[0]; // Extract just the date part
    if (!acc[date]) acc[date] = 0;
    acc[date] += o.total;
    return acc;
  }, {} as Record<string, number>);

  const sortedDates = Object.keys(dailyStats).sort((a,b) => {
      // Basic DD/MM/YYYY sorting helper
      const [da, ma, aa] = a.split('/').map(Number);
      const [db, mb, ab] = b.split('/').map(Number);
      return new Date(ab, mb-1, db).getTime() - new Date(aa, ma-1, da).getTime();
  });

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
           <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest mb-1">Faturamento Bruto (Total Pago)</p>
           <h4 className="text-3xl font-black text-green-700">R$ {totalRevenue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</h4>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
           <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest mb-1">Lucro Operacional Estimado</p>
           <h4 className="text-3xl font-black text-blue-700">R$ {totalProfit.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</h4>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
           <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest mb-1">Ticket Médio por Venda</p>
           <h4 className="text-3xl font-black text-gray-900">R$ {avgTicket.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</h4>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-4 bg-gray-50 border-b font-black text-gray-800 uppercase text-xs tracking-widest">Recebimentos Recentes</div>
            <div className="divide-y divide-gray-100">
               {paidOrders.length === 0 ? (
                 <div className="p-8 text-center text-gray-500 font-medium italic">Nenhum pagamento registrado ainda.</div>
               ) : (
                 paidOrders.slice(0, 10).map(order => (
                    <div key={order.id} className="p-4 flex justify-between items-center hover:bg-gray-50 transition-colors">
                       <div>
                          <p className="font-black text-gray-900">{order.cliente.nome}</p>
                          <p className="text-[10px] text-gray-600 font-bold uppercase tracking-tight">O.S. #{order.id.toString().slice(-6)} • {order.data}</p>
                       </div>
                       <div className="text-right">
                          <p className="font-black text-gray-900 text-lg">R$ {order.total.toFixed(2)}</p>
                          <p className="text-[10px] text-emerald-600 font-black uppercase tracking-widest border-b border-emerald-100">Liquidado</p>
                       </div>
                    </div>
                 ))
               )}
            </div>
         </div>

         <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden h-fit">
            <div className="p-4 bg-gray-50 border-b font-black text-gray-800 uppercase text-xs tracking-widest">Consolidado Diário</div>
            <div className="overflow-x-auto">
               <table className="w-full text-sm text-left">
                  <thead className="bg-gray-50 text-[10px] text-gray-700 uppercase font-black tracking-widest">
                    <tr>
                      <th className="p-4">Data Fiscal</th>
                      <th className="p-4 text-right">Volume de Vendas</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {sortedDates.map(date => (
                      <tr key={date} className="hover:bg-gray-50 transition-colors">
                        <td className="p-4 font-bold text-gray-900">{date}</td>
                        <td className="p-4 text-right font-black text-green-700 text-lg">R$ {dailyStats[date].toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
               </table>
            </div>
         </div>
      </div>
    </div>
  );
};

export default CashFlow;

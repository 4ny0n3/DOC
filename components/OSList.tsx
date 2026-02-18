
import React from 'react';
import { ServiceOrder, OSStatus } from '../types';
import { STATUS_CONFIG } from '../constants';

interface OSListProps {
  orders: ServiceOrder[];
  filterStatus: OSStatus | null;
  onUpdateStatus: (id: number, status: OSStatus) => void;
}

const OSList: React.FC<OSListProps> = ({ orders, filterStatus, onUpdateStatus }) => {
  const filteredOrders = filterStatus ? orders.filter(o => o.status === filterStatus) : orders;

  const printOS = (order: ServiceOrder) => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;
    
    printWindow.document.write(`
      <html>
        <head>
          <title>O.S. #${order.id} - ${order.cliente.nome}</title>
          <style>
            body { font-family: sans-serif; padding: 40px; color: #333; }
            .header { display: flex; justify-content: space-between; border-bottom: 2px solid #000; padding-bottom: 20px; margin-bottom: 20px; }
            .section { margin-bottom: 30px; }
            .section-title { font-weight: bold; text-transform: uppercase; font-size: 14px; border-bottom: 1px solid #ddd; padding-bottom: 5px; margin-bottom: 10px; }
            .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
            table { width: 100%; border-collapse: collapse; margin-top: 10px; }
            th, td { border: 1px solid #ddd; padding: 10px; text-align: left; font-size: 12px; }
            th { background: #f9f9f9; }
            .totals { margin-top: 20px; text-align: right; }
            .grand-total { font-size: 20px; font-weight: bold; margin-top: 10px; }
          </style>
        </head>
        <body>
          <div class="header">
            <div>
              <h1 style="margin:0">DOC OFICINA</h1>
              <p style="margin:5px 0">Gestão Automotiva Profissional</p>
            </div>
            <div style="text-align:right">
              <h2 style="margin:0">ORDEM DE SERVIÇO #${order.id}</h2>
              <p style="margin:5px 0">Data: ${order.data}</p>
            </div>
          </div>

          <div class="section">
            <div class="section-title">Dados do Cliente e Veículo</div>
            <div class="grid">
              <div>
                <p><strong>Cliente:</strong> ${order.cliente.nome}</p>
                <p><strong>Telefone:</strong> ${order.cliente.tel}</p>
                <p><strong>CPF:</strong> ${order.cliente.cpf}</p>
              </div>
              <div>
                <p><strong>Veículo:</strong> ${order.veiculo.modelo} ${order.veiculo.ano}</p>
                <p><strong>Placa:</strong> ${order.veiculo.placa}</p>
                <p><strong>KM:</strong> ${order.veiculo.km}</p>
              </div>
            </div>
          </div>

          <div class="section">
            <div class="section-title">Itens e Serviços</div>
            <table>
              <thead>
                <tr>
                  <th>Descrição</th>
                  <th>Preço Unit.</th>
                  <th>Qtd</th>
                  <th>Desc. %</th>
                  <th>Subtotal</th>
                </tr>
              </thead>
              <tbody>
                ${order.itens.map(item => `
                  <tr>
                    <td>${item.nome} (${item.type === 'service' ? 'Serviço' : 'Peça'})</td>
                    <td>R$ ${item.valor.toFixed(2)}</td>
                    <td>${item.qtd}</td>
                    <td>${item.desconto}%</td>
                    <td>R$ ${(item.valor * (1 - item.desconto / 100) * item.qtd).toFixed(2)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>

          <div class="totals">
             <p>Total de Serviços: R$ ${order.totalServicos.toFixed(2)}</p>
             <p>Total de Peças: R$ ${order.totalPecas.toFixed(2)}</p>
             <div class="grand-total">TOTAL GERAL: R$ ${order.total.toFixed(2)}</div>
          </div>

          <div style="margin-top:50px; border-top: 1px solid #000; padding-top: 10px; width: 300px; text-align: center; margin-left: auto; margin-right: auto;">
            Assinatura do Cliente
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-4 bg-gray-50 border-b border-gray-200 flex justify-between items-center">
        <h3 className="font-black text-gray-800 uppercase text-sm tracking-tight">Listagem de Ordens de Serviço {filterStatus && `(${filterStatus})`}</h3>
        <span className="text-xs text-gray-700 font-bold bg-gray-100 px-3 py-1 rounded-full">{filteredOrders.length} ordens encontradas</span>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="border-b bg-gray-50/50">
              <th className="p-4 font-black text-gray-700 uppercase text-[10px] tracking-widest">ID / Data</th>
              <th className="p-4 font-black text-gray-700 uppercase text-[10px] tracking-widest">Cliente / Veículo</th>
              <th className="p-4 font-black text-gray-700 uppercase text-[10px] tracking-widest">Total</th>
              <th className="p-4 font-black text-gray-700 uppercase text-[10px] tracking-widest">Status</th>
              <th className="p-4 font-black text-gray-700 uppercase text-[10px] tracking-widest text-center">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredOrders.length === 0 ? (
              <tr><td colSpan={5} className="p-12 text-center text-gray-500 italic font-medium">Nenhuma ordem encontrada.</td></tr>
            ) : (
              filteredOrders.map(order => (
                <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                  <td className="p-4">
                    <div className="font-black text-gray-900">#{order.id.toString().slice(-6)}</div>
                    <div className="text-[10px] text-gray-600 font-bold">{order.data}</div>
                  </td>
                  <td className="p-4">
                    <div className="font-bold text-gray-900">{order.cliente.nome}</div>
                    <div className="text-xs text-gray-700 font-medium">
                      {order.isAvulsa ? 'Venda Avulsa' : `${order.veiculo.modelo} • ${order.veiculo.placa}`}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="font-black text-gray-900">R$ {order.total.toFixed(2)}</div>
                    <div className="text-[10px] text-gray-600 font-bold uppercase">{order.itens.length} itens</div>
                  </td>
                  <td className="p-4">
                    <select 
                      value={order.status} 
                      onChange={e => onUpdateStatus(order.id, e.target.value as OSStatus)}
                      className={`text-[10px] font-black uppercase px-3 py-1.5 rounded-full border border-current cursor-pointer outline-none shadow-sm ${STATUS_CONFIG[order.status].bg} ${STATUS_CONFIG[order.status].text}`}
                    >
                      {Object.values(OSStatus).map(s => <option key={s} value={s} className="bg-white text-gray-900 font-bold">{s}</option>)}
                    </select>
                  </td>
                  <td className="p-4 text-center">
                    <div className="flex justify-center space-x-2">
                       <button onClick={() => printOS(order)} className="w-8 h-8 rounded bg-gray-100 text-gray-700 hover:bg-gray-200 flex items-center justify-center transition-all border border-gray-200 active:scale-95" title="Imprimir PDF">
                          <i className="fas fa-print"></i>
                       </button>
                       <button className="w-8 h-8 rounded bg-blue-50 text-blue-700 hover:bg-blue-100 flex items-center justify-center transition-all border border-blue-100 active:scale-95" title="Editar O.S.">
                          <i className="fas fa-edit"></i>
                       </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OSList;

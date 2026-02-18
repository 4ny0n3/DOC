
import React, { useState } from 'react';
import { Part, Service } from '../types';

interface InventoryProps {
  parts: Part[];
  setParts: React.Dispatch<React.SetStateAction<Part[]>>;
  services: Service[];
  setServices: React.Dispatch<React.SetStateAction<Service[]>>;
}

const Inventory: React.FC<InventoryProps> = ({ parts, setParts, services, setServices }) => {
  const [activeSubTab, setActiveSubTab] = useState<'parts' | 'services'>('parts');
  
  // New Part Form
  const [newPart, setNewPart] = useState({ cod: '', nome: '', app: '', custo: 0, venda: 0, qtd: 0, qtdMin: 5 });
  // New Service Form
  const [newService, setNewService] = useState({ nome: '', preco: 0 });

  const addPart = () => {
    if (!newPart.nome || !newPart.venda) return alert("Nome e preço de venda são obrigatórios");
    const part: Part = { ...newPart, id: Date.now().toString() };
    setParts(prev => [...prev, part]);
    setNewPart({ cod: '', nome: '', app: '', custo: 0, venda: 0, qtd: 0, qtdMin: 5 });
  };

  const addService = () => {
    if (!newService.nome || !newService.preco) return alert("Nome e preço são obrigatórios");
    const service: Service = { ...newService, id: Date.now().toString() };
    setServices(prev => [...prev, service]);
    setNewService({ nome: '', preco: 0 });
  };

  const deletePart = (id: string) => {
    if (confirm("Deseja realmente excluir esta peça?")) {
      setParts(prev => prev.filter(p => p.id !== id));
    }
  };

  const deleteService = (id: string) => {
    if (confirm("Deseja realmente excluir este serviço?")) {
      setServices(prev => prev.filter(s => s.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex space-x-4 border-b border-gray-200">
        <button 
          onClick={() => setActiveSubTab('parts')} 
          className={`pb-4 px-4 font-black text-sm transition-all tracking-tight uppercase ${activeSubTab === 'parts' ? 'border-b-4 border-yellow-400 text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
        >
          Peças & Estoque
        </button>
        <button 
          onClick={() => setActiveSubTab('services')} 
          className={`pb-4 px-4 font-black text-sm transition-all tracking-tight uppercase ${activeSubTab === 'services' ? 'border-b-4 border-yellow-400 text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
        >
          Serviços (Mão de Obra)
        </button>
      </div>

      {activeSubTab === 'parts' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           {/* Add Part Form */}
           <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 h-fit space-y-4">
              <h3 className="font-black text-gray-800 flex items-center space-x-2 uppercase text-xs tracking-widest">
                <i className="fas fa-plus-circle text-yellow-500"></i>
                <span>Cadastrar Nova Peça</span>
              </h3>
              <div className="space-y-3">
                <input type="text" placeholder="Código EAN/GTIN" value={newPart.cod} onChange={e => setNewPart({...newPart, cod: e.target.value})} className="w-full p-2 border border-gray-300 rounded font-medium text-gray-900" />
                <input type="text" placeholder="Nome da Peça" value={newPart.nome} onChange={e => setNewPart({...newPart, nome: e.target.value})} className="w-full p-2 border border-gray-300 rounded font-medium text-gray-900" />
                <input type="text" placeholder="Aplicação (Veículos)" value={newPart.app} onChange={e => setNewPart({...newPart, app: e.target.value})} className="w-full p-2 border border-gray-300 rounded font-medium text-gray-900" />
                <div className="grid grid-cols-2 gap-2">
                   <div>
                     <label className="text-[10px] font-black text-gray-600 uppercase">CUSTO (R$)</label>
                     <input type="number" value={newPart.custo} onChange={e => setNewPart({...newPart, custo: parseFloat(e.target.value) || 0})} className="w-full p-2 border border-gray-300 rounded font-bold text-gray-900" />
                   </div>
                   <div>
                     <label className="text-[10px] font-black text-gray-600 uppercase">VENDA (R$)</label>
                     <input type="number" value={newPart.venda} onChange={e => setNewPart({...newPart, venda: parseFloat(e.target.value) || 0})} className="w-full p-2 border border-gray-300 rounded font-bold text-gray-900" />
                   </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                   <div>
                     <label className="text-[10px] font-black text-gray-600 uppercase">Estoque Inicial</label>
                     <input type="number" value={newPart.qtd} onChange={e => setNewPart({...newPart, qtd: parseInt(e.target.value) || 0})} className="w-full p-2 border border-gray-300 rounded font-bold text-gray-900" />
                   </div>
                   <div>
                     <label className="text-[10px] font-black text-gray-600 uppercase">Qtd. Mínima</label>
                     <input type="number" value={newPart.qtdMin} onChange={e => setNewPart({...newPart, qtdMin: parseInt(e.target.value) || 0})} className="w-full p-2 border border-gray-300 rounded font-bold text-gray-900" />
                   </div>
                </div>
                <button onClick={addPart} className="w-full py-3 bg-gray-900 text-white font-black uppercase tracking-widest rounded-lg hover:bg-black transition-all active:scale-95 shadow-md">Salvar no Estoque</button>
              </div>
           </div>

           {/* Parts List */}
           <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-4 bg-gray-50 border-b flex justify-between items-center">
                 <h3 className="font-black text-gray-800 uppercase text-xs tracking-widest">Estoque Atual</h3>
                 <div className="text-xs text-gray-700 font-bold bg-gray-200 px-2 py-1 rounded-full">Total: {parts.length} itens</div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-gray-50 text-[10px] text-gray-700 uppercase font-black tracking-widest">
                    <tr>
                      <th className="p-4">Produto</th>
                      <th className="p-4 text-right">Custo</th>
                      <th className="p-4 text-right">Venda</th>
                      <th className="p-4 text-center">Estoque</th>
                      <th className="p-4 text-center"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {parts.length === 0 ? (
                      <tr><td colSpan={5} className="p-12 text-center text-gray-500 italic font-medium">Nenhuma peça cadastrada.</td></tr>
                    ) : (
                      parts.map(part => (
                        <tr key={part.id} className="hover:bg-gray-50 transition-colors">
                           <td className="p-4">
                             <div className="font-bold text-gray-900">{part.nome}</div>
                             <div className="text-[10px] text-gray-600 font-bold uppercase tracking-tight">{part.cod} • {part.app}</div>
                           </td>
                           <td className="p-4 text-right text-gray-700 font-semibold">R$ {part.custo.toFixed(2)}</td>
                           <td className="p-4 text-right font-black text-gray-900">R$ {part.venda.toFixed(2)}</td>
                           <td className="p-4 text-center">
                             <span className={`inline-block px-3 py-1 rounded-full font-black text-xs border ${part.qtd <= part.qtdMin ? 'bg-red-50 text-red-800 border-red-200' : 'bg-green-50 text-green-800 border-green-200'}`}>
                               {part.qtd}
                             </span>
                           </td>
                           <td className="p-4 text-center">
                             <button onClick={() => deletePart(part.id)} className="text-red-400 hover:text-red-700 p-2 transition-colors">
                               <i className="fas fa-trash"></i>
                             </button>
                           </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
           </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           {/* Add Service Form */}
           <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 h-fit space-y-4">
              <h3 className="font-black text-gray-800 flex items-center space-x-2 uppercase text-xs tracking-widest">
                <i className="fas fa-plus-circle text-blue-500"></i>
                <span>Cadastrar Novo Serviço</span>
              </h3>
              <div className="space-y-3">
                <input type="text" placeholder="Nome do Serviço" value={newService.nome} onChange={e => setNewService({...newService, nome: e.target.value})} className="w-full p-2 border border-gray-300 rounded font-medium text-gray-900" />
                <div>
                  <label className="text-[10px] font-black text-gray-600 uppercase">Preço Sugerido (R$)</label>
                  <input type="number" value={newService.preco} onChange={e => setNewService({...newService, preco: parseFloat(e.target.value) || 0})} className="w-full p-2 border border-gray-300 rounded font-bold text-gray-900" />
                </div>
                <button onClick={addService} className="w-full py-3 bg-gray-900 text-white font-black uppercase tracking-widest rounded-lg hover:bg-black transition-all active:scale-95 shadow-md">Salvar Serviço</button>
              </div>
           </div>

           {/* Services List */}
           <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-4 bg-gray-50 border-b flex justify-between items-center">
                 <h3 className="font-black text-gray-800 uppercase text-xs tracking-widest">Tabela de Preços</h3>
                 <div className="text-xs text-gray-700 font-bold bg-gray-200 px-2 py-1 rounded-full">{services.length} serviços</div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-gray-50 text-[10px] text-gray-700 uppercase font-black tracking-widest">
                    <tr>
                      <th className="p-4">Descrição do Serviço</th>
                      <th className="p-4 text-right">Preço</th>
                      <th className="p-4 text-center"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {services.length === 0 ? (
                      <tr><td colSpan={3} className="p-12 text-center text-gray-500 italic font-medium">Nenhum serviço cadastrado.</td></tr>
                    ) : (
                      services.map(service => (
                        <tr key={service.id} className="hover:bg-gray-50 transition-colors">
                           <td className="p-4 font-bold text-gray-900">{service.nome}</td>
                           <td className="p-4 text-right font-black text-gray-900">R$ {service.preco.toFixed(2)}</td>
                           <td className="p-4 text-center">
                             <button onClick={() => deleteService(service.id)} className="text-red-400 hover:text-red-700 p-2 transition-colors">
                               <i className="fas fa-trash"></i>
                             </button>
                           </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default Inventory;

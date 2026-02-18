
import React, { useState, useEffect } from 'react';
import { OSStatus, Part, Service, ServiceOrder, OSItem } from '../types';
import { analyzeVehicleIssue } from '../geminiService';

interface OSFormProps {
  parts: Part[];
  services: Service[];
  onSubmit: (order: ServiceOrder) => void;
  onCancel: () => void;
}

const OSForm: React.FC<OSFormProps> = ({ parts, services, onSubmit, onCancel }) => {
  const [isAvulsa, setIsAvulsa] = useState(false);
  const [cliente, setCliente] = useState({ nome: '', cpf: '', tel: '', apelido: '', endereco: '' });
  const [veiculo, setVeiculo] = useState({ placa: '', modelo: '', ano: '', km: 0, proxRevisao: 0, litragem: '', motor: '', combustivel: 'Flex', chassi: '' });
  const [equipe, setEquipe] = useState({ recepcao: '', mecanico: '' });
  const [itens, setItens] = useState<OSItem[]>([]);
  const [status, setStatus] = useState<OSStatus>(OSStatus.ABERTA);
  
  const [symptoms, setSymptoms] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiDiagnostic, setAiDiagnostic] = useState('');

  const [selectedPart, setSelectedPart] = useState('');
  const [selectedService, setSelectedService] = useState('');

  const handleAiAnalysis = async () => {
    if (!symptoms) return alert("Descreva os sintomas para a análise.");
    setIsAnalyzing(true);
    const result = await analyzeVehicleIssue(symptoms, `${veiculo.modelo} ${veiculo.ano} (${veiculo.motor})`);
    setAiDiagnostic(result || '');
    setIsAnalyzing(false);
  };

  const addItem = (type: 'part' | 'service', id: string) => {
    if (!id) return;
    const item = type === 'part' ? parts.find(p => p.id === id) : services.find(s => s.id === id);
    if (!item) return;

    const newItem: OSItem = {
      type,
      id: item.id,
      nome: item.nome,
      valor: type === 'part' ? (item as Part).venda : (item as Service).preco,
      custo: type === 'part' ? (item as Part).custo : 0,
      desconto: 0,
      qtd: 1
    };

    setItens(prev => [...prev, newItem]);
  };

  const removeItem = (index: number) => {
    setItens(prev => prev.filter((_, i) => i !== index));
  };

  const calculateTotals = () => {
    const totalServicos = itens.filter(i => i.type === 'service').reduce((acc, i) => acc + (i.valor * (1 - i.desconto / 100)) * i.qtd, 0);
    const totalPecas = itens.filter(i => i.type === 'part').reduce((acc, i) => acc + (i.valor * (1 - i.desconto / 100)) * i.qtd, 0);
    const lucroTotal = itens.reduce((acc, i) => {
       const vendaFinal = (i.valor * (1 - i.desconto / 100)) * i.qtd;
       const custoFinal = i.custo * i.qtd;
       return acc + (vendaFinal - custoFinal);
    }, 0);

    return { totalServicos, totalPecas, total: totalServicos + totalPecas, lucroTotal };
  };

  const totals = calculateTotals();

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAvulsa && !cliente.nome) return alert("Nome do cliente é obrigatório");
    
    const newOrder: ServiceOrder = {
      id: Date.now(),
      data: new Date().toLocaleDateString('pt-BR'),
      status,
      isAvulsa,
      cliente: isAvulsa ? { nome: 'O.S. Avulsa', cpf: '', tel: '', apelido: '', endereco: '' } : cliente,
      veiculo: isAvulsa ? { placa: '', modelo: '', ano: '', km: 0, proxRevisao: 0, litragem: '', motor: '', combustivel: '', chassi: '' } : veiculo,
      equipe,
      itens,
      diagnosticoIA: aiDiagnostic,
      ...totals
    };

    onSubmit(newOrder);
  };

  return (
    <div className="max-w-4xl mx-auto pb-12">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-black text-gray-900">Nova Ordem de Serviço</h2>
        <button onClick={onCancel} className="text-gray-600 hover:text-gray-900 transition-colors">
          <i className="fas fa-times text-xl"></i>
        </button>
      </div>

      <form onSubmit={handleFormSubmit} className="space-y-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <label className="flex items-center space-x-2 cursor-pointer mb-4 p-2 bg-yellow-50 rounded border border-yellow-200 w-fit">
            <input type="checkbox" checked={isAvulsa} onChange={e => setIsAvulsa(e.target.checked)} className="w-5 h-5 accent-yellow-500" />
            <span className="font-black text-gray-800 uppercase text-xs tracking-wider">O.S. Avulsa (Venda Direta)</span>
          </label>

          {!isAvulsa && (
            <div className="space-y-8 mt-6">
              <div>
                <h3 className="text-xs font-black text-gray-600 uppercase tracking-widest mb-4 border-b border-gray-100 pb-2 flex items-center">
                  <span className="bg-gray-800 text-white w-5 h-5 rounded-full flex items-center justify-center mr-2 text-[10px]">1</span>
                  Dados do Cliente
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-black text-gray-700 uppercase">Nome Completo</label>
                    <input type="text" value={cliente.nome} onChange={e => setCliente({...cliente, nome: e.target.value})} className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-yellow-400 outline-none text-gray-900 font-medium" placeholder="Nome do Cliente" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-black text-gray-700 uppercase">CPF</label>
                    <input type="text" value={cliente.cpf} onChange={e => setCliente({...cliente, cpf: e.target.value})} className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-yellow-400 outline-none text-gray-900 font-medium" placeholder="000.000.000-00" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-black text-gray-700 uppercase">Telefone</label>
                    <input type="text" value={cliente.tel} onChange={e => setCliente({...cliente, tel: e.target.value})} className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-yellow-400 outline-none text-gray-900 font-medium" placeholder="(00) 00000-0000" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-black text-gray-700 uppercase">Apelido</label>
                    <input type="text" value={cliente.apelido} onChange={e => setCliente({...cliente, apelido: e.target.value})} className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-yellow-400 outline-none text-gray-900 font-medium" placeholder="Ex: Tio João" />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-black text-gray-600 uppercase tracking-widest mb-4 border-b border-gray-100 pb-2 flex items-center">
                   <span className="bg-gray-800 text-white w-5 h-5 rounded-full flex items-center justify-center mr-2 text-[10px]">2</span>
                   Especificações do Veículo
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-black text-gray-700 uppercase">Placa</label>
                    <input type="text" value={veiculo.placa} onChange={e => setVeiculo({...veiculo, placa: e.target.value.toUpperCase()})} className="w-full p-2 border border-gray-300 rounded font-mono uppercase text-gray-900 font-bold" placeholder="ABC-1234" />
                  </div>
                  <div className="space-y-1 md:col-span-2">
                    <label className="text-xs font-black text-gray-700 uppercase">Modelo / Marca</label>
                    <input type="text" value={veiculo.modelo} onChange={e => setVeiculo({...veiculo, modelo: e.target.value})} className="w-full p-2 border border-gray-300 rounded text-gray-900 font-medium" placeholder="Ex: VW Golf TSI" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-black text-gray-700 uppercase">Ano</label>
                    <input type="text" value={veiculo.ano} onChange={e => setVeiculo({...veiculo, ano: e.target.value})} className="w-full p-2 border border-gray-300 rounded text-gray-900 font-medium" placeholder="2020" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-black text-gray-700 uppercase">KM Atual</label>
                    <input type="number" value={veiculo.km} onChange={e => {
                        const km = parseInt(e.target.value) || 0;
                        setVeiculo({...veiculo, km, proxRevisao: km + 10000});
                    }} className="w-full p-2 border border-gray-300 rounded text-gray-900 font-bold" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-black text-gray-600 uppercase">Próx. Revisão</label>
                    <input type="number" value={veiculo.proxRevisao} readOnly className="w-full p-2 border border-gray-200 rounded bg-gray-50 text-gray-700 font-bold" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-black text-gray-700 uppercase">Combustível</label>
                    <select value={veiculo.combustivel} onChange={e => setVeiculo({...veiculo, combustivel: e.target.value})} className="w-full p-2 border border-gray-300 rounded text-gray-900 font-medium">
                        <option>Flex</option>
                        <option>Gasolina</option>
                        <option>Etanol</option>
                        <option>Diesel</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-black text-gray-700 uppercase">Motor</label>
                    <input type="text" value={veiculo.motor} onChange={e => setVeiculo({...veiculo, motor: e.target.value})} className="w-full p-2 border border-gray-300 rounded text-gray-900 font-medium" placeholder="1.4 TSI" />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* AI Analysis Section */}
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-xl shadow-lg text-white border border-gray-700">
          <div className="flex items-center space-x-2 mb-4">
             <i className="fas fa-robot text-yellow-400 text-xl shadow-yellow-400/20 shadow-sm"></i>
             <h3 className="font-black text-lg uppercase tracking-tight">Assistente de Diagnóstico (IA)</h3>
          </div>
          <div className="space-y-4">
            <textarea 
              value={symptoms} 
              onChange={e => setSymptoms(e.target.value)}
              placeholder="Descreva aqui o problema relatado pelo cliente para obter sugestões..." 
              className="w-full h-24 bg-gray-700/50 border border-gray-600 rounded-lg p-3 text-sm focus:ring-2 focus:ring-yellow-400 outline-none placeholder-gray-400 text-white font-medium"
            />
            <button 
              type="button" 
              onClick={handleAiAnalysis}
              disabled={isAnalyzing}
              className="w-full py-3 bg-yellow-400 text-black font-black uppercase tracking-widest rounded-lg hover:bg-yellow-300 transition-all flex items-center justify-center space-x-2 disabled:opacity-50 shadow-lg shadow-yellow-400/10"
            >
              {isAnalyzing ? <><i className="fas fa-circle-notch fa-spin"></i><span>Analisando...</span></> : <><i className="fas fa-magic"></i><span>Gerar Pré-Diagnóstico</span></>}
            </button>
            {aiDiagnostic && (
              <div className="mt-4 p-4 bg-gray-900/50 rounded-lg border border-gray-700 text-sm leading-relaxed text-gray-100 font-medium">
                <p className="font-black text-yellow-400 mb-1 flex items-center">
                   <i className="fas fa-lightbulb mr-2"></i> Sugestão Técnica:
                </p>
                {aiDiagnostic}
              </div>
            )}
          </div>
        </div>

        {/* Items Section */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
           <h3 className="text-xs font-black text-gray-600 uppercase tracking-widest mb-4 border-b border-gray-100 pb-2 flex items-center">
              <span className="bg-gray-800 text-white w-5 h-5 rounded-full flex items-center justify-center mr-2 text-[10px]">3</span>
              Serviços e Peças
           </h3>
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="space-y-3">
                <label className="text-xs font-black text-gray-700 uppercase">Incluir Serviço</label>
                <div className="flex space-x-2">
                  <select 
                    value={selectedService} 
                    onChange={e => setSelectedService(e.target.value)} 
                    className="flex-1 p-2 border border-gray-300 rounded text-gray-900 font-medium"
                  >
                    <option value="">Selecione um serviço...</option>
                    {services.map(s => <option key={s.id} value={s.id}>{s.nome} (R$ {s.preco.toFixed(2)})</option>)}
                  </select>
                  <button type="button" onClick={() => { addItem('service', selectedService); setSelectedService(''); }} className="px-5 bg-gray-900 text-white rounded font-black hover:bg-black transition-colors">+</button>
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-xs font-black text-gray-700 uppercase">Incluir Peça</label>
                <div className="flex space-x-2">
                  <select 
                    value={selectedPart} 
                    onChange={e => setSelectedPart(e.target.value)} 
                    className="flex-1 p-2 border border-gray-300 rounded text-gray-900 font-medium"
                  >
                    <option value="">Selecione uma peça...</option>
                    {parts.map(p => <option key={p.id} value={p.id}>{p.nome} (Esq: {p.qtd})</option>)}
                  </select>
                  <button type="button" onClick={() => { addItem('part', selectedPart); setSelectedPart(''); }} className="px-5 bg-gray-900 text-white rounded font-black hover:bg-black transition-colors">+</button>
                </div>
              </div>
           </div>

           {/* Itens Table */}
           <div className="overflow-x-auto border rounded-lg border-gray-100">
             <table className="w-full text-sm text-left">
               <thead>
                 <tr className="border-b bg-gray-50">
                    <th className="p-3 font-black text-gray-700 uppercase text-[10px]">Tipo</th>
                    <th className="p-3 font-black text-gray-700 uppercase text-[10px]">Descrição</th>
                    <th className="p-3 font-black text-gray-700 uppercase text-[10px]">Preço Unit.</th>
                    <th className="p-3 font-black text-gray-700 uppercase text-[10px]">Qtd</th>
                    <th className="p-3 font-black text-gray-700 uppercase text-[10px]">Desc. %</th>
                    <th className="p-3 font-black text-gray-700 uppercase text-[10px]">Subtotal</th>
                    <th className="p-3 text-center"></th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-gray-100">
                 {itens.length === 0 ? (
                   <tr><td colSpan={7} className="p-8 text-center text-gray-500 italic font-medium">Nenhum item adicionado ainda.</td></tr>
                 ) : (
                   itens.map((item, idx) => (
                     <tr key={idx} className="hover:bg-gray-50 transition-colors">
                        <td className="p-3">
                          <span className={`text-[10px] font-black px-2 py-0.5 rounded-full border ${item.type === 'service' ? 'bg-blue-50 text-blue-800 border-blue-200' : 'bg-purple-50 text-purple-800 border-purple-200'}`}>
                            {item.type === 'service' ? 'SERVIÇO' : 'PEÇA'}
                          </span>
                        </td>
                        <td className="p-3 font-bold text-gray-900">{item.nome}</td>
                        <td className="p-3 font-medium text-gray-700">R$ {item.valor.toFixed(2)}</td>
                        <td className="p-3">
                          <input type="number" min="1" value={item.qtd} onChange={e => {
                            const newItens = [...itens];
                            newItens[idx].qtd = parseInt(e.target.value) || 1;
                            setItens(newItens);
                          }} className="w-16 p-1 border border-gray-300 rounded text-center font-bold text-gray-900" />
                        </td>
                        <td className="p-3">
                          <input type="number" min="0" max="100" value={item.desconto} onChange={e => {
                            const newItens = [...itens];
                            newItens[idx].desconto = parseFloat(e.target.value) || 0;
                            setItens(newItens);
                          }} className="w-16 p-1 border border-gray-300 rounded text-center font-bold text-gray-900" />
                        </td>
                        <td className="p-3 font-black text-gray-900">
                          R$ {(item.valor * (1 - item.desconto / 100) * item.qtd).toFixed(2)}
                        </td>
                        <td className="p-3 text-center">
                          <button type="button" onClick={() => removeItem(idx)} className="text-red-500 hover:text-red-700 p-2 transition-colors">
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

        {/* Final Settings & Totals */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <div className="md:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h3 className="text-xs font-black text-gray-600 uppercase tracking-widest mb-4 border-b border-gray-100 pb-2 flex items-center">
                 <span className="bg-gray-800 text-white w-5 h-5 rounded-full flex items-center justify-center mr-2 text-[10px]">4</span>
                 Finalização
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-black text-gray-700 uppercase">Status Inicial</label>
                  <select value={status} onChange={e => setStatus(e.target.value as OSStatus)} className="w-full p-2 border border-gray-300 rounded font-black text-gray-900">
                    {Object.values(OSStatus).map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-black text-gray-700 uppercase">Mecânico Responsável</label>
                  <input type="text" value={equipe.mecanico} onChange={e => setEquipe({...equipe, mecanico: e.target.value})} className="w-full p-2 border border-gray-300 rounded text-gray-900 font-medium" placeholder="Nome do Mecânico" />
                </div>
              </div>
           </div>

           <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold text-gray-600 uppercase">
                  <span>Mão de Obra:</span>
                  <span className="text-gray-900">R$ {totals.totalServicos.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xs font-bold text-gray-600 uppercase">
                  <span>Peças:</span>
                  <span className="text-gray-900">R$ {totals.totalPecas.toFixed(2)}</span>
                </div>
                <div className="pt-2 border-t border-gray-100 flex justify-between text-2xl font-black text-gray-900">
                  <span className="text-xs uppercase tracking-widest self-center">TOTAL:</span>
                  <span>R$ {totals.total.toFixed(2)}</span>
                </div>
              </div>
              <button type="submit" className="w-full mt-6 py-4 bg-yellow-400 text-black font-black uppercase tracking-widest rounded-lg hover:bg-yellow-300 transition-all shadow-md shadow-yellow-400/20 active:scale-95">
                Salvar Ordem de Serviço
              </button>
           </div>
        </div>
      </form>
    </div>
  );
};

export default OSForm;

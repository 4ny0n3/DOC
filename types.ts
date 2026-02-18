
export enum OSStatus {
  ABERTA = "Aberta",
  AGUARDANDO_APROVACAO = "Aguardando aprovação",
  EM_AVALIACAO = "Em avaliação",
  EM_SERVICO = "Em serviço",
  AGUARDANDO_PECAS = "Aguardando peças",
  FINALIZADA = "Finalizada",
  FINALIZADO_NAO_PAGO = "Finalizado e não pago",
  PAGO = "Pago",
  CANCELADA = "Cancelada"
}

export interface Part {
  id: string;
  cod: string;
  nome: string;
  app: string;
  custo: number;
  venda: number;
  qtd: number;
  qtdMin: number;
}

export interface Service {
  id: string;
  nome: string;
  preco: number;
}

export interface OSItem {
  type: 'part' | 'service';
  id: string;
  nome: string;
  valor: number;
  custo: number;
  desconto: number;
  qtd: number;
}

export interface ServiceOrder {
  id: number;
  data: string;
  status: OSStatus;
  isAvulsa: boolean;
  cliente: {
    nome: string;
    cpf: string;
    tel: string;
    apelido: string;
    endereco: string;
  };
  veiculo: {
    placa: string;
    modelo: string;
    ano: string;
    km: number;
    proxRevisao: number;
    litragem: string;
    motor: string;
    combustivel: string;
    chassi: string;
  };
  equipe: {
    recepcao: string;
    mecanico: string;
  };
  itens: OSItem[];
  totalServicos: number;
  totalPecas: number;
  total: number;
  lucroTotal: number;
  diagnosticoIA?: string;
}

export interface Appointment {
  id: string;
  data: string;
  hora: string;
  titulo: string;
  tipo: string;
  obs: string;
}

export interface CashTransaction {
  id: string;
  data: string;
  tipo: 'entrada' | 'saida';
  valor: number;
  descricao: string;
  osId?: number;
}

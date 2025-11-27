import { TipoLancamento } from '../enums/tipoLancamento.enum';
import { Situacao } from '../enums/situacao.enum';

export interface Extrato {
  contaId: number;
  data: string;
  descricao: string;
  parcela: string;
  dataBaixa: string;
  valor: number;
  saldo: number;
  situacao: Situacao; 
  tipo: TipoLancamento;    
}

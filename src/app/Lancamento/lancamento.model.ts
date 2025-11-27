

export interface LancamentoDTO {
  id?: number;
  descricao: string;
  parcela: string;
  dataLanca: string; 
  dataVenci: string; 
  dataBaixa: string; 
  destinatarioId?: number | null;
  valorDocumento: number;
  contaId?: number | null;
  centroCustoId?: number | null;
  tipoLancamento?: number; 
  situacao?: number;    
}




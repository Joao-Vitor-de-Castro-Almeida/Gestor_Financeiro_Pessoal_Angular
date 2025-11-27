export interface ContaDTO {
  id: number;
  numero: string;
  tipoConta: string;
  agencia: string;
  clienteId?: number;
  titular?: string;
  bancoId?: number;
  banco?: string;
  saldo: number;
  limite: number;
  descricao: string;
}

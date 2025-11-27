export enum TipoLancamento {
  CREDITO = 0,
  DEBITO = 1
}

export const TipoLancamentoLabel: Record<TipoLancamento, string> = {
  [TipoLancamento.CREDITO]: 'CREDITO',
  [TipoLancamento.DEBITO]: 'DEBITO'
};

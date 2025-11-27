export enum Situacao {
  ABERTO = 0,
  BAIXADO = 1
}

export const SituacaoLabel: Record<Situacao, string> = {
  [Situacao.ABERTO]: 'ABERTO',
  [Situacao.BAIXADO]: 'BAIXADO'
};

export enum TipoConta {
  CONTACORRENTE = 0,
  CONTAINVESTIMENTO = 1,
  CARTAOCREDITO = 2,
  ALIMENTACAO = 3,
  POUPANCA = 4
}

export const TipoContaLabel: Record<TipoConta, string> = {
  [TipoConta.CONTACORRENTE]: 'Conta Corrente',
  [TipoConta.CONTAINVESTIMENTO]: 'Conta Investimento',
  [TipoConta.CARTAOCREDITO]: 'Cartão de Crédito',
  [TipoConta.ALIMENTACAO]: 'Alimentação',
  [TipoConta.POUPANCA]: 'Poupança'
};

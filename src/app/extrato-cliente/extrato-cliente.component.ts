import { Component, OnInit, ChangeDetectorRef, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ContaService } from '../Conta/conta.service';
import { LancamentoService } from '../Lancamento/lancamento.service';
import { ContaDTO } from '../Conta/conta.model';
import { LancamentoDTO } from '../Lancamento/lancamento.model';
import { Extrato } from './extrato.model';
import { TipoLancamento, TipoLancamentoLabel } from '../enums/tipoLancamento.enum';
import { Situacao, SituacaoLabel } from '../enums/situacao.enum';

@Component({
  selector: 'app-extrato-cliente',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './extrato-cliente.component.html'
})
export class ExtratoClienteComponent implements OnInit {

  contas: ContaDTO[] = [];
  extratos: Extrato[] = [];
  extratosFiltrados: Extrato[] = [];
  selectedConta?: ContaDTO;

  saldoAtual = 0;
  limiteAtual = 0;
  erro = '';

  TipoLancamento = TipoLancamento;
  TipoLancamentoLabel = TipoLancamentoLabel;
  Situacao = Situacao;
  SituacaoLabel = SituacaoLabel;

  @Output() contaAtualizada = new EventEmitter<ContaDTO>();

  constructor(
    private contaService: ContaService,
    private lancamentoService: LancamentoService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadContas();
  }

  private loadContas(): void {
    this.contaService.listar().subscribe({
      next: data => this.contas = data ?? [],
      error: () => this.erro = 'Erro ao carregar contas.'
    });
  }

  onContaChange(): void {
    if (!this.selectedConta?.id) {
      this.resetView();
      return;
    }

    this.lancamentoService.listarPorConta(this.selectedConta.id).subscribe({
      next: lancamentos => {
        this.extratos = this.mapearLancamentosParaExtrato(lancamentos ?? []);
        this.extratos.sort((a, b) => {
          const ta = a.data ? new Date(a.data).getTime() : Infinity;
          const tb = b.data ? new Date(b.data).getTime() : Infinity;
          return ta - tb;
        });
        this.aplicarFiltroPorConta();
      },
      error: () => this.erro = 'Erro ao carregar extrato da conta selecionada.'
    });
  }

  private resetView(): void {
    this.extratos = [];
    this.extratosFiltrados = [];
    this.saldoAtual = 0;
    this.limiteAtual = 0;
  }

  private aplicarFiltroPorConta(): void {
    if (!this.selectedConta) return;

    this.extratosFiltrados = this.extratos.filter(e => e.contaId === this.selectedConta!.id);
    this.calcularSaldoELimite();
  }

  private mapearLancamentosParaExtrato(lancamentos: LancamentoDTO[]): Extrato[] {
    return lancamentos.map(l => {
      const rawTipo = l.tipoLancamento;
      const rawSituacao = l.situacao;

      let tipo: TipoLancamento;
      if (typeof rawTipo === 'number') {
        tipo = rawTipo === TipoLancamento.DEBITO ? TipoLancamento.DEBITO : TipoLancamento.CREDITO;
      } else {
        tipo = (rawTipo && (String(rawTipo).toUpperCase() === 'DEBITO')) ? TipoLancamento.DEBITO : TipoLancamento.CREDITO;
      }

      let situacao: Situacao;
      if (typeof rawSituacao === 'number') {
        situacao = rawSituacao === Situacao.BAIXADO ? Situacao.BAIXADO : Situacao.ABERTO;
      } else {
        situacao = (rawSituacao && (String(rawSituacao).toUpperCase() === 'BAIXADO')) ? Situacao.BAIXADO : Situacao.ABERTO;
      }

      const dataStr = (l as any).dataBaixa ?? (l as any).dataLanca ?? '';
      const dataIso = this.parseToIsoDateString(String(dataStr || ''));

      return {
        contaId: Number(l.contaId ?? 0),
        data: dataIso,
        descricao: l.descricao ?? '',
        parcela: l.parcela ?? '',
        dataBaixa: (l as any).dataBaixa ? String((l as any).dataBaixa) : '',
        valor: Number(l.valorDocumento ?? 0),
        saldo: 0,
        situacao,
        tipo
      } as Extrato;
    });
  }

  private parseToIsoDateString(value: string): string {
    if (!value) return '';
    const d = new Date(value);
    if (!isNaN(d.getTime())) return d.toISOString();
    const parts = value.split(/[\/\-\.]/).map(p => p.trim());
    if (parts.length === 3) {
      const [dStr, mStr, yStr] = parts;
      const day = Number(dStr), month = Number(mStr) - 1, year = Number(yStr);
      const dt = new Date(year, month, day);
      if (!isNaN(dt.getTime())) return dt.toISOString();
    }
    return '';
  }

  private calcularSaldoELimite(): void {
    if (!this.selectedConta) return;

    let saldo = Number(this.selectedConta.saldo ?? 0);
    const limiteInicial = Number(this.selectedConta.limite ?? 0);
    let totalCreditosEmAberto = 0;

    const parseTipo = (v: any): TipoLancamento => {
      if (v == null) return TipoLancamento.CREDITO;
      if (typeof v === 'number') return v === TipoLancamento.DEBITO ? TipoLancamento.DEBITO : TipoLancamento.CREDITO;
      const s = String(v).trim().toUpperCase();
      if (s === 'DEBITO' || s === '1') return TipoLancamento.DEBITO;
      return TipoLancamento.CREDITO;
    };

    const parseSituacao = (v: any): Situacao => {
      if (v == null) return Situacao.ABERTO;
      if (typeof v === 'number') return v === Situacao.BAIXADO ? Situacao.BAIXADO : Situacao.ABERTO;
      const s = String(v).trim().toUpperCase();
      if (s === 'BAIXADO' || s === '1') return Situacao.BAIXADO;
      return Situacao.ABERTO;
    };

    this.extratosFiltrados.forEach(item => {
      const tipo = parseTipo((item as any).tipo);
      const situacao = parseSituacao((item as any).situacao);
      const valor = Number(item.valor ?? 0);

      if (tipo === TipoLancamento.DEBITO && situacao === Situacao.BAIXADO) {
        saldo -= valor;
      }

      if (tipo === TipoLancamento.CREDITO && situacao === Situacao.ABERTO) {
        totalCreditosEmAberto += valor;
      }

      item.saldo = saldo;
    });

    const limite = limiteInicial - totalCreditosEmAberto;

    // atualiza propriedades locais de exibição
    this.saldoAtual = saldo;
    this.limiteAtual = limite;

    // atualiza a conta selecionada com os novos valores e emite para o pai
    if (this.selectedConta) {
      this.selectedConta = {
        ...this.selectedConta,
        saldo: this.saldoAtual,
        limite: this.limiteAtual
      };

      this.contaAtualizada.emit(this.selectedConta);
    }

    this.cdr.detectChanges();
  }
}
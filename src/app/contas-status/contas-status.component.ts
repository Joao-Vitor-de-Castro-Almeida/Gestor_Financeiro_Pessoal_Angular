import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe, CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LancamentoService } from '../Lancamento/lancamento.service';
import { LancamentoDTO } from '../Lancamento/lancamento.model';
import { SituacaoLabel } from '../enums/situacao.enum';
import { TipoLancamentoLabel } from '../enums/tipoLancamento.enum';
import { ContaService } from '../Conta/conta.service';
import { ContaDTO } from '../Conta/conta.model';

@Component({
  selector: 'app-contas-status',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    DatePipe,
    CurrencyPipe
  ],
  templateUrl: './contas-status.component.html'
})
export class ContasStatusComponent implements OnInit {

  lancamentos: LancamentoDTO[] = [];
  pendentes: LancamentoDTO[] = [];
  pagas: LancamentoDTO[] = [];
  contas: ContaDTO[] = [];

  selectedContaId?: number;
  dataVencimentoFiltro: string = '';

  carregando = false;
  erro = '';

  SituacaoLabel = SituacaoLabel;
  TipoLancamentoLabel = TipoLancamentoLabel;

  constructor(
    private contaService: ContaService,
    private lancamentoService: LancamentoService
  ) {}

  ngOnInit(): void {
    this.loadContas();
    this.loadLancamentos();
  }

  private loadContas(): void {
    this.contaService.listar().subscribe({
      next: data => this.contas = data,
      error: () => this.erro = 'Erro ao carregar contas.'
    });
  }

  private loadLancamentos(): void {
    this.carregando = true;
    this.lancamentoService.listar().subscribe({
      next: data => {
        this.lancamentos = data;
        this.atualizarListas();
        this.carregando = false;
      },
      error: () => {
        this.erro = 'Erro ao carregar lançamentos.';
        this.carregando = false;
      }
    });
  }

  onContaChange(): void {
    this.atualizarListas();
  }

  filtrarPorData(): void {
    this.atualizarListas();
  }

  private atualizarListas(): void {
    let filtrados = this.lancamentos;

    // filtro por conta
    if (this.selectedContaId) {
      filtrados = filtrados.filter(l => l.contaId === this.selectedContaId);
    }

    // filtro por data
    if (this.dataVencimentoFiltro) {
      filtrados = filtrados.filter(l =>
        l.dataVenci?.startsWith(this.dataVencimentoFiltro)
      );
    }

    this.pendentes = filtrados.filter(l => !l.dataBaixa);
    this.pagas = filtrados.filter(l => l.dataBaixa);
  }

  baixarLancamento(lanc: LancamentoDTO): void {
    if (!lanc.id) return;

    if (confirm(`Deseja marcar o lançamento "${lanc.descricao}" como pago?`)) {
      this.lancamentoService.baixar(lanc.id).subscribe({
        next: () => this.loadLancamentos(),
        error: () => this.erro = 'Erro ao baixar o lançamento.'
      });
    }
  }
}

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LancamentoService } from './lancamento.service';
import { LancamentoDTO } from './lancamento.model';
import { ContaDTO } from '../Conta/conta.model';
import { ContaService } from '../Conta/conta.service';
import { DestinatarioDTO } from '../Destinatario/destinatario.model';
import { DestinatarioService } from '../Destinatario/destinatario.service';
import { CentroCusto, CentroCustoService } from '../CentroCusto/centroCusto.service';
import { TipoLancamento, TipoLancamentoLabel } from '../enums/tipoLancamento.enum';
import { Situacao, SituacaoLabel } from '../enums/situacao.enum';

@Component({
  selector: 'app-lancamento',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './lancamento.component.html'
})
export class LancamentoComponent implements OnInit {

  lancamentos: LancamentoDTO[] = [];
  contas: ContaDTO[] = [];
  destinatarios: DestinatarioDTO[] = [];
  centrosCusto: CentroCusto[] = [];
  tiposLancamento = Object.keys(TipoLancamento).filter(k => isNaN(Number(k)));
  
  situacoesKeys: Situacao[] = Object.values(Situacao)
    .filter(v => typeof v === 'number') as Situacao[];

    tipoLancamentosKeys: TipoLancamento[] = Object.values(TipoLancamento)
    .filter(v => typeof v === 'number') as TipoLancamento[];

  SituacaoLabel = SituacaoLabel;
  TipoLancamentoLabel = TipoLancamentoLabel;

  carregando = false;
  erro = '';
  novoLancamento: LancamentoDTO = this.criarLancamentoVazio();

  constructor(
    private lancamentoService: LancamentoService,
    private contaService: ContaService,
    private centroCustoService: CentroCustoService,
    private destinatarioService: DestinatarioService
  ) {}

  ngOnInit(): void {
    this.loadLancamentos();
    this.loadContas();
    this.loadCentrosCusto();
    this.loadDestinatarios();
  }

  criarLancamentoVazio(): LancamentoDTO {
    const hoje = new Date().toISOString().substring(0,10);
    return {
      descricao: '',
      parcela: '',
      dataLanca: hoje,
      dataVenci: hoje,
      dataBaixa: hoje,
      valorDocumento: 0,
      tipoLancamento: TipoLancamento.CREDITO,
      situacao: Situacao.ABERTO
    };
  }

  novo(): void {
    this.novoLancamento = this.criarLancamentoVazio();
  }

  salvarLancamento(): void {
    this.carregando = true;
    this.erro = '';

    const acao = this.novoLancamento.id && this.novoLancamento.id > 0
      ? this.lancamentoService.atualizar(this.novoLancamento)
      : this.lancamentoService.criar(this.novoLancamento);

    acao.subscribe({
      next: () => { this.loadLancamentos(); this.novo(); this.carregando = false; },
      error: () => { this.erro = 'Erro ao salvar lançamento'; this.carregando = false; }
    });
  }

  editarLancamento(lanc: LancamentoDTO): void {
    this.novoLancamento = { ...lanc };
  }

  excluirLancamento(lanc: LancamentoDTO): void {
    if (!confirm(`Deseja realmente excluir o lançamento ${lanc.descricao}?`)) return;

    this.carregando = true;
    this.lancamentoService.remover(lanc.id!).subscribe({
      next: () => this.loadLancamentos(),
      error: () => { this.erro = 'Erro ao excluir lançamento'; this.carregando = false; }
    });
  }

  baixarLancamento(lanc: LancamentoDTO): void {
    this.lancamentoService.baixar(lanc.id!).subscribe({
      next: () => this.loadLancamentos(),
      error: () => { this.erro = 'Erro ao baixar lançamento'; }
    });
  }

  getContaNumero(contaId?: number | null): string {
    if (!contaId) return '';
    const conta = this.contas.find(c => c.id === contaId);
    return conta ? conta.numero : '';
  }

  getCentroCustoDescricao(id?: number | null): string {
    if (!id) return '';
    const cc = this.centrosCusto.find(c => c.id === id);
    return cc ? cc.descricao : '';
  }

  getDestinatario(destinatarioId?: number | null): string {
    if (!destinatarioId) return '';
    const destinatario = this.destinatarios.find(d => d.id === destinatarioId);
    return destinatario ? destinatario.razaoSocial : '';
  }

  private loadLancamentos(): void {
    this.carregando = true;
    this.lancamentoService.listar().subscribe({
      next: data => { this.lancamentos = data; this.carregando = false; },
      error: () => { this.erro = 'Erro ao carregar lançamentos'; this.carregando = false; }
    });
  }

  private loadContas(): void {
    this.contaService.listar().subscribe({
      next: data => this.contas = data,
      error: () => this.erro = 'Erro ao carregar contas'
    });
  }

  private loadDestinatarios(): void {
    this.destinatarioService.listar().subscribe({
      next: data => this.destinatarios = data,
      error: () => this.erro = 'Erro ao carregar contas'
    });
  }

  private loadCentrosCusto(): void {
    this.centroCustoService.listar().subscribe({
      next: data => this.centrosCusto = data,
      error: () => this.erro = 'Erro ao carregar centros de custo'
    });
  }
}

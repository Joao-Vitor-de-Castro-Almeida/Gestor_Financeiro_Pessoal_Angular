import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ContaService } from './conta.service';
import { ContaDTO } from './conta.model';
import { ClienteService } from '../Cliente/cliente.service';
import { Cliente } from '../Cliente/cliente.model';
import { BancoService } from '../Banco/banco.service';
import { Banco } from '../Banco/banco.model';
import { TipoConta } from '../enums/tipoConta.enum';


@Component({
  selector: 'app-conta',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './conta.component.html'
})
export class ContaComponent implements OnInit {

  contas: ContaDTO[] = [];
  clientes: Cliente[] = [];
  bancos: Banco[] = [];
  tiposConta: string[] = Object.keys(TipoConta).filter(k => isNaN(Number(k)));

  carregando: boolean = false;
  erro: string = '';
  novaConta: ContaDTO = this.criarContaVazia();

  constructor(
    private contaService: ContaService,
    private clienteService: ClienteService,
    private bancoService: BancoService
  ) {}

  ngOnInit(): void {
    this.loadContas();
    this.loadClientes();
    this.loadBancos();
  }

  criarContaVazia(): ContaDTO {
    return {
      id: 0,
      numero: '',
      tipoConta: '',
      agencia: '',
      clienteId: 0,
      titular: '',
      bancoId: 0,
      banco: '',
      saldo: 0,
      limite: 0,
      descricao: ''
    };
  }

  loadContas(): void {
    this.carregando = true;
    this.contaService.listar().subscribe({
      next: data => { this.contas = data; this.carregando = false; },
      error: () => { this.erro = 'Erro ao carregar contas'; this.carregando = false; }
    });
  }

  loadClientes(): void {
    this.clienteService.listar().subscribe({
      next: data => this.clientes = data.map(c => ({ ...c, id: c.id ?? 0 })),
      error: () => this.erro = 'Erro ao carregar clientes'
    });
  }

  loadBancos(): void {
    this.bancoService.listar().subscribe({
      next: data => this.bancos = data.map(b => ({ ...b, id: b.id ?? 0 })),
      error: () => this.erro = 'Erro ao carregar bancos'
    });
  }

  novo(): void {
    this.novaConta = this.criarContaVazia();
  }

  salvarConta(): void {
    this.carregando = true;
    this.erro = '';

    const acao = this.novaConta.id && this.novaConta.id > 0
      ? this.contaService.atualizar(this.novaConta)
      : this.contaService.criar(this.novaConta);

    acao.subscribe({
      next: () => {
        this.loadContas();
        this.novo();
      },
      error: () => {
        this.erro = 'Erro ao salvar conta';
        this.carregando = false;
      }
    });
  }

  editarConta(conta: ContaDTO): void {
    this.novaConta = { ...conta };
  }

  excluirConta(conta: ContaDTO): void {
    if (!confirm(`Deseja realmente excluir a conta ${conta.numero}?`)) return;

    this.carregando = true;
    this.contaService.remover(conta.id).subscribe({
      next: () => this.loadContas(),
      error: () => {
        this.erro = 'Erro ao excluir conta';
        this.carregando = false;
      }
    });
  }


getClienteNome(clienteId?: number): string {
  if (clienteId == null) return ''; 
  const cliente = this.clientes.find(c => c.id === clienteId);
  return cliente ? cliente.nome : '';
}

getBancoNome(bancoId?: number): string {
  if (bancoId == null) return '';
  const banco = this.bancos.find(b => b.id === bancoId);
  return banco ? banco.razaoSocial : '';
}




}

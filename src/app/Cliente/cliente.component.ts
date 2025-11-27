import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ClienteService, Cliente } from './cliente.service';

@Component({
  selector: 'app-cliente',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cliente.component.html'
})
export class ClienteComponent implements OnInit {
  clientes: Cliente[] = [];
  clienteEdit: Cliente = { nome: '', cpf: '', email: '', password: '', telefone: '' };
  carregando = false;
  erro: string | null = null;
  constructor(private clienteService: ClienteService) {}
  ngOnInit(): void { this.listar(); }
  listar(): void {
    this.carregando = true; this.erro = null;
    this.clienteService.listar().subscribe({
      next: data => { this.clientes = data; this.carregando = false; },
      error: err => { console.error(err); this.erro = 'Erro ao carregar clientes'; this.carregando = false; }
    });
  }
  novo(): void { this.clienteEdit = { nome: '', cpf: '', email: '', password: '', telefone: '' }; }
  editar(cliente: Cliente): void { this.clienteEdit = { ...cliente }; }
  salvar(): void {
    this.carregando = true; this.erro = null;
    const payload = {
      nome: this.clienteEdit.nome,
      cpf: this.clienteEdit.cpf,
      email: this.clienteEdit.email,
      password: this.clienteEdit.password,
      telefone: this.clienteEdit.telefone
    };
    if (this.clienteEdit.id != null && this.clienteEdit.id > 0) {
      this.clienteService.atualizar(this.clienteEdit.id, payload).subscribe({
        next: () => { this.listar(); this.novo(); },
        error: err => { console.error(err); this.erro = 'Erro ao atualizar cliente'; this.carregando = false; }
      });
    } else {
      this.clienteService.criar(payload).subscribe({
        next: () => { this.listar(); this.novo(); },
        error: err => { console.error(err); this.erro = 'Erro ao criar cliente'; this.carregando = false; }
      });
    }
  }
  excluir(id: number): void {
    if (!confirm('Deseja realmente excluir este cliente?')) return;
    this.carregando = true;
    this.clienteService.remover(id).subscribe({
      next: () => this.listar(),
      error: err => { console.error(err); this.erro = 'Erro ao remover cliente'; this.carregando = false; }
    });
  }
}

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BancoService, Banco } from './banco.service';

@Component({
  selector: 'app-banco',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './banco.component.html'
})
export class BancoComponent implements OnInit {
  bancos: Banco[] = [];
  bancoEdit: Banco = { razaoSocial: '' };
  carregando = false;
  erro: string | null = null;
  constructor(private bancoService: BancoService) {}
  ngOnInit(): void { this.listar(); }
  listar(): void {
    this.carregando = true; this.erro = null;
    this.bancoService.listar().subscribe({
      next: data => { this.bancos = data; this.carregando = false; },
      error: err => { console.error(err); this.erro = 'Erro ao carregar bancos'; this.carregando = false; }
    });
  }
  novo(): void { this.bancoEdit = { razaoSocial: '' }; }
  editar(banco: Banco): void { this.bancoEdit = { ...banco }; }
  salvar(): void {
    this.carregando = true; this.erro = null;
    if (this.bancoEdit.id != null && this.bancoEdit.id > 0) {
      this.bancoService.atualizar(this.bancoEdit.id, { razaoSocial: this.bancoEdit.razaoSocial }).subscribe({
        next: () => { this.listar(); this.novo(); },
        error: err => { console.error(err); this.erro = 'Erro ao atualizar banco'; this.carregando = false; }
      });
    } else {
      this.bancoService.criar({ razaoSocial: this.bancoEdit.razaoSocial }).subscribe({
        next: () => { this.listar(); this.novo(); },
        error: err => { console.error(err); this.erro = 'Erro ao criar banco'; this.carregando = false; }
      });
    }
  }
  excluir(id: number): void {
    if (!confirm('Deseja realmente excluir este banco?')) return;
    this.carregando = true;
    this.bancoService.remover(id).subscribe({
      next: () => this.listar(),
      error: err => { console.error(err); this.erro = 'Erro ao remover banco'; this.carregando = false; }
    });
  }
}

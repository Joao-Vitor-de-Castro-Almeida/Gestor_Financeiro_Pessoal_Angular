import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CentroCustoService, CentroCusto } from './centroCusto.service';

@Component({
  selector: 'app-centroCusto',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './centroCusto.component.html'
})

export class CentroCustoComponent implements OnInit {
  centros: CentroCusto[] = [];
  centroEdit: CentroCusto = { descricao: '' };
  carregando = false;
  erro: string | null = null;

  constructor(private centroCustoService: CentroCustoService) { }

  ngOnInit(): void {
     this.listar();
     }

  listar(): void {
    this.carregando = true; this.erro = null;
    this.centroCustoService.listar().subscribe({
      next: data => { this.centros = data; this.carregando = false; },
      error: err => { console.error(err); this.erro = 'Erro ao carregar centros'; this.carregando = false; }
    });
  }

  novo(): void {
     this.centroEdit = { descricao: '' }; 
    }

  editar(centro: CentroCusto): void {
     this.centroEdit = { ...centro };
     }

  salvar(): void {
    this.carregando = true; this.erro = null;
    if (this.centroEdit.id != null && this.centroEdit.id > 0) {
      this.centroCustoService.atualizar(this.centroEdit.id, { descricao: this.centroEdit.descricao }).subscribe({
        next: () => { this.listar(); this.novo(); },
        error: err => { console.error(err); this.erro = 'Erro ao atualizar centro'; this.carregando = false; }
      });
    } else {
      this.centroCustoService.criar({ descricao: this.centroEdit.descricao }).subscribe({
        next: () => { this.listar(); this.novo(); },
        error: err => { console.error(err); this.erro = 'Erro ao criar centro'; this.carregando = false; }
      });
    }
  }

  excluir(id: number): void {
    if (!confirm('Deseja realmente excluir este centro?')) return;
    this.carregando = true;
    this.centroCustoService.remover(id).subscribe({
      next: () => this.listar(),
      error: err => { console.error(err); this.erro = 'Erro ao remover centro'; this.carregando = false; }
    });
  }

}

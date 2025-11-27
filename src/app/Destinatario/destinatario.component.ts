import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { DestinatarioService } from "./destinatario.service";
import { DestinatarioDTO } from "./destinatario.model";

@Component({
  selector: "app-destinatario",
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: "./destinatario.component.html",
})
export class DestinatarioComponent implements OnInit {

  destinatarios: DestinatarioDTO[] = [];
  carregando = false;
  erro = "";
  novoDestinatario: DestinatarioDTO = this.criarDestinatarioVazio();

  constructor(private destinatarioService: DestinatarioService) {}

  ngOnInit(): void {
    this.loadDestinatarios();
  }

  criarDestinatarioVazio(): DestinatarioDTO {
    return {
      razaoSocial: "",
    };
  }

  novo(): void {
    this.novoDestinatario = this.criarDestinatarioVazio();
  }

  salvarDestinatario(): void {
    this.carregando = true;
    this.erro = "";

    const acao =
      this.novoDestinatario.id && this.novoDestinatario.id > 0
        ? this.destinatarioService.atualizar(this.novoDestinatario)
        : this.destinatarioService.criar(this.novoDestinatario);

    acao.subscribe({
      next: () => {
        this.loadDestinatarios();
        this.novo();
        this.carregando = false;
      },
      error: () => {
        this.erro = "Erro ao salvar destinatário";
        this.carregando = false;
      },
    });
  }

  editarDestinatario(dest: DestinatarioDTO): void {
    this.novoDestinatario = { ...dest };
  }

  excluirDestinatario(dest: DestinatarioDTO): void {
    if (!confirm(`Deseja realmente excluir o destinatário ${dest.razaoSocial}?`))
      return;

    this.carregando = true;

    this.destinatarioService.remover(dest.id!).subscribe({
      next: () => this.loadDestinatarios(),
      error: () => {
        this.erro = "Erro ao excluir destinatário";
        this.carregando = false;
      },
    });
  }

  private loadDestinatarios(): void {
    this.carregando = true;
    this.destinatarioService.listar().subscribe({
      next: (data) => {
        this.destinatarios = data;
        this.carregando = false;
      },
      error: () => {
        this.erro = "Erro ao carregar destinatários";
        this.carregando = false;
      },
    });
  }
}

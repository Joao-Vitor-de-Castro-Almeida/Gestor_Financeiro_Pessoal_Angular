import { Component } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ContaService } from '../Conta/conta.service';
import { ContaDTO } from '../Conta/conta.model';

@Component({
  selector: 'app-transacao-conta',
  standalone: true,
  imports: [CommonModule, FormsModule, CurrencyPipe],
  templateUrl: './TransacaoConta.component.html'
})
export class TransacaoContaComponent {
  contas: ContaDTO[] = [];
  selectedConta?: ContaDTO;
  valor: number = 0;
  mensagem: string = '';
  erro: string = '';

  constructor(private contaService: ContaService) {
    this.carregarContas();
  }

  carregarContas() {
    this.contaService.listar().subscribe({
      next: (res: ContaDTO[]) => this.contas = res,
      error: (err) => this.erro = 'Erro ao carregar contas'
    });
  }

  depositar() {
    if (!this.selectedConta) return;
    this.contaService.depositar(this.selectedConta.id, this.valor).subscribe({
      next: (contaAtualizada: ContaDTO) => {
        this.selectedConta = contaAtualizada;
        this.mensagem = `Depósito de R$ ${this.valor.toFixed(2)} realizado com sucesso!`;
        this.valor = 0;
      },
      error: (err) => this.erro = err.error?.message || 'Erro ao depositar'
    });
  }

  sacar() {
    if (!this.selectedConta) return;
    this.contaService.sacar(this.selectedConta.id, this.valor).subscribe({
      next: (contaAtualizada: ContaDTO) => {
        this.selectedConta = contaAtualizada;
        this.mensagem = `Saque de R$ ${this.valor.toFixed(2)} realizado com sucesso!`;
        this.valor = 0;
      },
      error: (err) => this.erro = err.error?.message || 'Erro ao sacar'
    });
  }
}

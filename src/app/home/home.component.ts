import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html'
})
export class HomeComponent {
  menuItems = [
    { label: 'Cliente', route: '/cliente', description: 'Gerencie seus clientes' },
    { label: 'Conta', route: '/conta', description: 'Gerencie suas contas' },
    { label: 'Banco', route: '/banco', description: 'Gerencie os bancos' },
    { label: 'Centro de Custo', route: '/centroCusto', description: 'Gerencie centros de custo' },
    { label: 'Lançamento', route: '/lancamento', description: 'Gerencie lançamentos' },
    { label: 'Destinatário', route: '/destinatario', description: 'Gerencie destinatários' },
    { label: 'Contas-status', route: '/contas-status', description: 'Gerencie suaa contas pendentes' },
    { label: 'Extrato', route: '/extrato-cliente', description: 'Gera o extrato do cliente' },
    { label: 'Transações', route: '/transacao-conta', description: 'Depositar ou sacar de uma conta' } 
  ];
}

import { Routes } from '@angular/router';
import { BancoComponent } from './Banco/banco.component';
import { CentroCustoComponent } from './CentroCusto/centroCusto.component';
import { ClienteComponent } from './Cliente/cliente.component';
import { ContaComponent } from './Conta/conta.component';
import { DestinatarioComponent } from './Destinatario/destinatario.component';
import { LancamentoComponent } from './Lancamento/lancamento.component';
import { TransacaoContaComponent } from './TransacaoConta/TransacaoConta.component';
import { AuthComponent } from './Auth/auth.component';
import { authGuard } from './Auth/auth.guard';
import { HomeComponent }from './home/home.component'

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: AuthComponent },
  { path: 'home', component: HomeComponent, canActivate: [authGuard] },
  { path: 'cliente', component: ClienteComponent, canActivate: [authGuard] },
  { path: 'conta', component: ContaComponent, canActivate: [authGuard] },
  { path: 'banco', component: BancoComponent, canActivate: [authGuard] },
  { path: 'centroCusto', component: CentroCustoComponent, canActivate: [authGuard] },
  { path: 'contas-status',loadComponent: () => import('./contas-status/contas-status.component').then(m => m.ContasStatusComponent),canActivate: [authGuard]},
  { path: 'lancamento', component: LancamentoComponent, canActivate: [authGuard] },
  { path: 'destinatario', component: DestinatarioComponent, canActivate: [authGuard] },
  { path: 'extrato-cliente', loadComponent: () => import('./extrato-cliente/extrato-cliente.component').then(m => m.ExtratoClienteComponent), canActivate: [authGuard] },
  { path: 'transacao-conta', component: TransacaoContaComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: 'login' }
];

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ContaDTO } from './conta.model';

@Injectable({
  providedIn: 'root'
})
export class ContaService {

  private baseUrl = 'http://localhost:8080/conta';

  constructor(private http: HttpClient) {}

  listar(): Observable<ContaDTO[]> {
    return this.http.get<ContaDTO[]>(this.baseUrl);
  }

  criar(conta: ContaDTO): Observable<ContaDTO> {
    return this.http.post<ContaDTO>(this.baseUrl, conta);
  }

  atualizar(conta: ContaDTO): Observable<ContaDTO> {
    return this.http.put<ContaDTO>(`${this.baseUrl}/${conta.id}`, conta);
  }

  remover(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }

  pegarSaldoELimite(id: number): Observable<ContaDTO> {
    return this.http.get<ContaDTO>(`${this.baseUrl}/${id}/saldo-limite`);
  }

  depositar(contaId: number, valor: number): Observable<ContaDTO> {
    return this.http.post<ContaDTO>(`${this.baseUrl}/${contaId}/depositar`, null, { params: { valor } });
  }

  sacar(contaId: number, valor: number): Observable<ContaDTO> {
    return this.http.post<ContaDTO>(`${this.baseUrl}/${contaId}/sacar`, null, { params: { valor } });
  }

}

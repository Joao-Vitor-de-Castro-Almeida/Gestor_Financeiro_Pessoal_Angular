import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Cliente {
  id?: number;
  nome: string;
  cpf: string;
  email: string;
  password: string;
  telefone: string;
}

@Injectable({ providedIn: 'root' })
export class ClienteService {
  private baseUrl = 'http://localhost:8080/cliente';
  constructor(private http: HttpClient) { }
  listar(): Observable<Cliente[]> { return this.http.get<Cliente[]>(this.baseUrl); }
  criar(cliente: Partial<Cliente>): Observable<Cliente> { return this.http.post<Cliente>(this.baseUrl, cliente); }
  atualizar(id: number, cliente: Partial<Cliente>): Observable<Cliente> { return this.http.put<Cliente>(`${this.baseUrl}/${id}`, cliente); }
  remover(id: number): Observable<void> { return this.http.delete<void>(`${this.baseUrl}/${id}`); }
}

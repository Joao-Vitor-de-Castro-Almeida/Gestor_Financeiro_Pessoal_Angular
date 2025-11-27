import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Banco {
  id?: number;
  razaoSocial: string;
}

@Injectable({ providedIn: 'root' })

export class BancoService {

  private baseUrl = 'http://localhost:8080/banco';

  constructor(private http: HttpClient) {}

  listar(): Observable<Banco[]> { return this.http.get<Banco[]>(this.baseUrl); }

  criar(banco: Partial<Banco>): Observable<Banco> { return this.http.post<Banco>(this.baseUrl, banco); }

  atualizar(id: number, banco: Partial<Banco>): Observable<Banco> { return this.http.put<Banco>(`${this.baseUrl}/${id}`, banco); }
  
  remover(id: number): Observable<void> { return this.http.delete<void>(`${this.baseUrl}/${id}`); }
}

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface CentroCusto {
  id?: number;
  descricao: string;
}

@Injectable({ providedIn: 'root' })
export class CentroCustoService {
  private baseUrl = 'http://localhost:8080/centroCusto';

  constructor(private http: HttpClient) {}

  listar(): Observable<CentroCusto[]> { 
    return this.http.get<CentroCusto[]>(this.baseUrl);
   }

  criar(centroCusto: Partial<CentroCusto>): Observable<CentroCusto> { 
    return this.http.post<CentroCusto>(this.baseUrl, centroCusto);
   }
  
  atualizar(id: number, centroCusto: Partial<CentroCusto>): Observable<CentroCusto> {
     return this.http.put<CentroCusto>(`${this.baseUrl}/${id}`, centroCusto); 
    }
  
  remover(id: number): Observable<void> {
     return this.http.delete<void>(`${this.baseUrl}/${id}`); 
    }
}

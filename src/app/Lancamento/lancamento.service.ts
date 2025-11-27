import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LancamentoDTO } from './lancamento.model';
import { map } from 'rxjs/operators';
import { TipoLancamento } from '../enums/tipoLancamento.enum';
import { Situacao } from '../enums/situacao.enum';

@Injectable({
  providedIn: 'root'
})
export class LancamentoService {

  private apiUrl = 'http://localhost:8080/lancamento'; 

  constructor(private http: HttpClient) {}

  listar(): Observable<LancamentoDTO[]> {
    return this.http.get<LancamentoDTO[]>(this.apiUrl);
  }

  criar(lanc: LancamentoDTO): Observable<LancamentoDTO> {
    return this.http.post<LancamentoDTO>(this.apiUrl, lanc);
  }

  atualizar(lanc: LancamentoDTO): Observable<LancamentoDTO> {
    return this.http.put<LancamentoDTO>(`${this.apiUrl}/${lanc.id}`, lanc);
  }

  remover(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  baixar(id: number): Observable<void> {
    return this.http.patch<void>(`${this.apiUrl}/${id}/baixar`, {});
  }

  listarPorConta(contaId: number): Observable<LancamentoDTO[]> {
  return this.http.get<LancamentoDTO[]>(`${this.apiUrl}?contaId=${contaId}`)
    .pipe(
      map(lancamentos =>
        lancamentos.map(l => ({
          ...l,
          tipoLabel: l.tipoLancamento === TipoLancamento.CREDITO ? 'CRÉDITO' : 'DÉBITO',
          situacaoLabel: l.situacao === Situacao.ABERTO ? 'ABERTO' : 'BAIXADO'
        }))
      )
    );
}

  
}

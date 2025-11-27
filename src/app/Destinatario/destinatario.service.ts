import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { DestinatarioDTO } from "./destinatario.model";


@Injectable({
  providedIn: "root",
})
export class DestinatarioService {
  private apiUrl = "http://localhost:8080/destinatario";

  constructor(private http: HttpClient) {}

    listar(): Observable<DestinatarioDTO[]> {
    return this.http.get<DestinatarioDTO[]>(this.apiUrl);
  }

  criar(dest: DestinatarioDTO): Observable<DestinatarioDTO> {
    return this.http.post<DestinatarioDTO>(this.apiUrl, dest);
  }

  atualizar(dest: DestinatarioDTO): Observable<DestinatarioDTO> {
    return this.http.put<DestinatarioDTO>(`${this.apiUrl}/${dest.id}`, dest);
  }

  remover(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

}

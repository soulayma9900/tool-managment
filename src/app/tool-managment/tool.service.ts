import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Tool {
  id?: number;
  name: string;
  description: string;
  // Ajoute d'autres champs si nécessaire
}

@Injectable({
  providedIn: 'root'
})
export class ToolService {
  private apiUrl = 'http://localhost:8082/api/tools'; // URL de ton backend

  constructor(private http: HttpClient) {}

  // Récupérer tous les outils
  getAll(): Observable<Tool[]> {
    return this.http.get<Tool[]>(this.apiUrl);
  }

  // Récupérer un outil par ID
  getById(id: number): Observable<Tool> {
    return this.http.get<Tool>(`${this.apiUrl}/${id}`);
  }

  // Créer un nouvel outil
  create(tool: Tool): Observable<Tool> {
    return this.http.post<Tool>(this.apiUrl, tool);
  }

  // Mettre à jour un outil existant
  update(id: number, tool: Tool): Observable<Tool> {
    return this.http.put<Tool>(`${this.apiUrl}/${id}`, tool);
  }

  // Supprimer un outil
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}

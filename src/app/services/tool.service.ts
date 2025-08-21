import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Tool, ToolCreateRequest, ToolUpdateRequest } from '../models/tool.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ToolService {
  private baseUrl = `${environment.apiUrl}/tools`;

  constructor(private http: HttpClient) { }

  // Récupérer tous les outils avec pagination
  getAllTools(page: number = 0, size: number = 10): Observable<any> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());
    
    return this.http.get<any>(`${this.baseUrl}`, { params });
  }

  // Récupérer un outil par ID
  getToolById(id: number): Observable<Tool> {
    return this.http.get<Tool>(`${this.baseUrl}/${id}`);
  }

  // Créer un nouvel outil
  createTool(tool: ToolCreateRequest): Observable<Tool> {
    return this.http.post<Tool>(`${this.baseUrl}`, tool);
  }

  // Mettre à jour un outil existant
  updateTool(id: number, tool: ToolUpdateRequest): Observable<Tool> {
    return this.http.put<Tool>(`${this.baseUrl}/${id}`, tool);
  }

  // Mise à jour partielle d'un outil
  partialUpdateTool(tool: ToolUpdateRequest): Observable<Tool> {
    return this.http.patch<Tool>(`${this.baseUrl}/${tool.id}`, tool);
  }

  // Supprimer un outil
  deleteTool(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }

  // Rechercher des outils par catégorie
  getToolsByCategory(category: string): Observable<Tool[]> {
    const params = new HttpParams().set('category', category);
    return this.http.get<Tool[]>(`${this.baseUrl}/search`, { params });
  }

  // Rechercher des outils par statut
  getToolsByStatus(status: string): Observable<Tool[]> {
    const params = new HttpParams().set('status', status);
    return this.http.get<Tool[]>(`${this.baseUrl}/search`, { params });
  }
}

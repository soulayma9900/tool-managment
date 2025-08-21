import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToolService } from '../../services/tool.service';
import { Tool, ToolCategory, ToolOutput, ToolStatus } from '../../models/tool.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class ListComponent implements OnInit {

  tools: Tool[] = [];
  loading = false;
  error: string | null = null;
  currentPage = 0;
  pageSize = 10;
  totalElements = 0;
  Math = Math; // Pour utiliser Math dans le template

  constructor(
    private router: Router,
    private toolService: ToolService
  ) {}

  ngOnInit(): void {
    // Charger directement les données mockées pour l'instant
    this.loadMockData();
    
    // Essayer de charger depuis l'API en arrière-plan
    this.loadToolsFromAPI();
  }

  private loadToolsFromAPI(): void {
    this.toolService.getAllTools(this.currentPage, this.pageSize).subscribe({
      next: (response) => {
        if (response && (response.content || response.length > 0)) {
          this.tools = response.content || response;
          this.totalElements = response.totalElements || response.length;
          console.log('Données chargées depuis l\'API:', this.tools);
        }
      },
      error: (err) => {
        console.log('API non disponible, utilisation des données mockées:', err.message);
        // On garde les données mockées déjà chargées
      }
    });
  }

  loadMockData(): void {
    this.tools = [
      {
        id: 1,
        name: 'Text Generator AI',
        description: 'Generates intelligent and creative text content',
        category: ToolCategory.TEXT_TO_TEXT,
        outputType: ToolOutput.TEXT,
        status: ToolStatus.ACTIVE,
        prompt: 'Generate text about...',
        aiModelId: 1,
        aiModelName: 'GPT-4o'
      },
      {
        id: 2,
        name: 'Image Generator',
        description: 'Creates images from text descriptions',
        category: ToolCategory.TEXT_TO_IMAGE,
        outputType: ToolOutput.IMAGE,
        status: ToolStatus.ACTIVE,
        prompt: 'Create an image of...',
        aiModelId: 2,
        aiModelName: 'GPT-4 Turbo'
      },
      {
        id: 3,
        name: 'Code Assistant',
        description: 'Helps with code generation and review',
        category: ToolCategory.CODE_GENERATION,
        outputType: ToolOutput.TEXT,
        status: ToolStatus.ACTIVE,
        prompt: 'Generate code for...',
        aiModelId: 3,
        aiModelName: 'GPT-4.1 Nano'
      },
      {
        id: 4,
        name: 'Data Analyzer',
        description: 'Analyzes and visualizes complex data',
        category: ToolCategory.DATA_ANALYSIS,
        outputType: ToolOutput.JSON,
        status: ToolStatus.IN_DEVELOPMENT,
        prompt: 'Analyze the following data...',
        aiModelId: 4,
        aiModelName: 'GPT-4.1 Mini'
      }
    ];
    this.totalElements = this.tools.length;
  }

  goToAdd(): void {
    this.router.navigate(['/tools/add']);
  }

  goToEdit(id: number): void {
    this.router.navigate(['/tools/edit', id]);
  }

  deleteTool(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet outil ?')) {
      // Supprimer de la liste locale
      this.tools = this.tools.filter(t => t.id !== id);
      this.totalElements = this.tools.length;
      
      // Essayer de supprimer via l'API
      this.toolService.deleteTool(id).subscribe({
        next: () => {
          console.log('Outil supprimé avec succès');
        },
        error: (err) => {
          console.log('Erreur lors de la suppression via API:', err.message);
          // L'outil a déjà été supprimé localement
        }
      });
    }
  }

  getCategoryLabel(category: ToolCategory): string {
    const labels: Record<ToolCategory, string> = {
      [ToolCategory.TEXT_TO_TEXT]: 'Text to Text',
      [ToolCategory.TEXT_TO_IMAGE]: 'Text to Image',
      [ToolCategory.TEXT_TO_AUDIO]: 'Text to Audio',
      [ToolCategory.IMAGE_TO_TEXT]: 'Image to Text',
      [ToolCategory.AUDIO_TO_TEXT]: 'Audio to Text',
      [ToolCategory.CODE_GENERATION]: 'Code Generation',
      [ToolCategory.DATA_ANALYSIS]: 'Data Analysis'
    };
    return labels[category] || category;
  }

  getStatusLabel(status: ToolStatus): string {
    const labels: Record<ToolStatus, string> = {
      [ToolStatus.ACTIVE]: 'Active',
      [ToolStatus.INACTIVE]: 'Inactive',
      [ToolStatus.IN_DEVELOPMENT]: 'In Development',
      [ToolStatus.DEPRECATED]: 'Deprecated'
    };
    return labels[status] || status;
  }

  getStatusClass(status: ToolStatus): string {
    const classes: Record<ToolStatus, string> = {
      [ToolStatus.ACTIVE]: 'status-active',
      [ToolStatus.INACTIVE]: 'status-inactive',
      [ToolStatus.IN_DEVELOPMENT]: 'status-draft',
      [ToolStatus.DEPRECATED]: 'status-archived'
    };
    return classes[status] || '';
  }

  onPageChange(page: number): void {
    this.currentPage = page;
    this.loadToolsFromAPI();
  }
}

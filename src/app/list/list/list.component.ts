import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToolService } from '../../tool-managment/tool.service';

interface Tool {
  id: number;
  name: string;
  description: string;
}

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss']
})
export class ListComponent implements OnInit {
  tools: Tool[] = [];

  constructor(
    private toolService: ToolService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadTools();
  }

    loadTools(): void {
    this.toolService.getAll().subscribe({
      next: (data) => {
        this.tools = data;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des outils', err);
      }
    });
  }

  onAdd(): void {
    this.router.navigate(['/tools/add']);
  }

  onEdit(tool: Tool): void {
    this.router.navigate(['/tools/edit', tool.id]);
  }

  onDelete(id: number): void {
    if (confirm('Voulez-vous vraiment supprimer cet outil ?')) {
      this.toolService.delete(id).subscribe({
        next: () => {
          this.loadTools();
        },
        error: (err) => {
          console.error('Erreur lors de la suppression', err);
        }
      });
    }
  }
}

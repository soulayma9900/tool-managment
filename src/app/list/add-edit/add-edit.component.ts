import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ToolService } from '../../services/tool.service';
import { AIModelService, AIModel } from '../../services/ai-model.service';
import { Tool, ToolCategory, ToolOutput, ToolStatus } from '../../models/tool.model';

@Component({
  selector: 'app-add-edit',
  templateUrl: './add-edit.component.html',
  styleUrls: ['./add-edit.component.css'],
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule]
})
export class AddEditComponent implements OnInit {

  form!: FormGroup;
  isEdit = false;
  toolId!: number;
  loading = false;
  error: string | null = null;
  
  // Enums pour les selects
  toolCategories = Object.values(ToolCategory);
  toolOutputs = Object.values(ToolOutput);
  toolStatuses = Object.values(ToolStatus);
  aiModels: AIModel[] = [];

  // Prévisualisation du formulaire HTML
  htmlFormPreview: string = '';
  htmlFormError: string = '';

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private toolService: ToolService,
    private aiModelService: AIModelService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadAIModels();
    
    this.toolId = this.route.snapshot.params['id'];
    if (this.toolId) {
      this.isEdit = true;
      this.loadTool();
    }
  }

  private initForm(): void {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(255)]],
      description: ['', Validators.maxLength(2000)],
      category: ['', Validators.required],
      outputType: ['', Validators.required],
      status: ['', Validators.required],
      prompt: ['', Validators.required],
      promptVersion: ['', Validators.maxLength(50)],
      htmlForm: [''],
      iconPath: ['', Validators.maxLength(255)],
      aiModelId: ['', [Validators.required, Validators.min(1)]]
    });

    // Écouter les changements du champ htmlForm pour la prévisualisation
    this.form.get('htmlForm')?.valueChanges.subscribe(value => {
      this.updateHtmlFormPreview(value);
    });
  }

  private loadAIModels(): void {
    this.aiModels = this.aiModelService.getAllModels();
  }

  private loadTool(): void {
    this.loading = true;
    this.toolService.getToolById(this.toolId).subscribe({
      next: (tool) => {
        this.form.patchValue({
          name: tool.name,
          description: tool.description,
          category: tool.category,
          outputType: tool.outputType,
          status: tool.status,
          prompt: tool.prompt,
          promptVersion: tool.promptVersion,
          htmlForm: tool.htmlForm,
          iconPath: tool.iconPath,
          aiModelId: tool.aiModelId
        });
        this.loading = false;
      },
      error: (err) => {
        console.error('Erreur lors du chargement de l\'outil:', err);
        this.error = 'Erreur lors du chargement de l\'outil';
        this.loading = false;
      }
    });
  }

  private updateHtmlFormPreview(jsonValue: string): void {
    if (!jsonValue || jsonValue.trim() === '') {
      this.htmlFormPreview = '';
      this.htmlFormError = '';
      return;
    }

    try {
      const parsed = JSON.parse(jsonValue);
      this.htmlFormPreview = this.generateHtmlPreview(parsed);
      this.htmlFormError = '';
    } catch (error) {
      this.htmlFormError = 'Invalid JSON format';
      this.htmlFormPreview = '';
    }
  }

  private generateHtmlPreview(data: any): string {
    if (typeof data === 'object' && data !== null) {
      let html = '<div class="form-preview">';
      
      for (const [key, value] of Object.entries(data)) {
        html += `<div class="form-field">`;
        html += `<label>${key}:</label>`;
        
        if (typeof value === 'string' && value.length > 100) {
          html += `<textarea readonly>${value}</textarea>`;
        } else if (typeof value === 'object') {
          html += `<pre>${JSON.stringify(value, null, 2)}</pre>`;
        } else {
          html += `<input type="text" value="${value}" readonly>`;
        }
        
        html += `</div>`;
      }
      
      html += '</div>';
      return html;
    }
    
    return `<div class="form-preview"><p>${data}</p></div>`;
  }

  save(): void {
    if (this.form.valid) {
      this.loading = true;
      this.error = null;

      const formValue = this.form.value;
      
      if (this.isEdit) {
        // Mise à jour
        const updateRequest = {
          id: this.toolId,
          ...formValue
        };
        
        this.toolService.partialUpdateTool(updateRequest).subscribe({
          next: () => {
            console.log('Outil mis à jour avec succès');
            this.router.navigate(['/tools/list']);
          },
          error: (err) => {
            console.error('Erreur lors de la mise à jour:', err);
            this.error = 'Erreur lors de la mise à jour de l\'outil';
            this.loading = false;
          }
        });
      } else {
        // Création
        this.toolService.createTool(formValue).subscribe({
          next: () => {
            console.log('Outil créé avec succès');
            this.router.navigate(['/tools/list']);
          },
          error: (err) => {
            console.error('Erreur lors de la création:', err);
            this.error = 'Erreur lors de la création de l\'outil';
            this.loading = false;
          }
        });
      }
    } else {
      this.markFormGroupTouched();
    }
  }

  private markFormGroupTouched(): void {
    Object.keys(this.form.controls).forEach(key => {
      const control = this.form.get(key);
      control?.markAsTouched();
    });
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

  getOutputLabel(output: ToolOutput): string {
    const labels: Record<ToolOutput, string> = {
      [ToolOutput.TEXT]: 'Text',
      [ToolOutput.IMAGE]: 'Image',
      [ToolOutput.JSON]: 'JSON',
      [ToolOutput.HTML]: 'HTML',
      [ToolOutput.MARKDOWN]: 'Markdown',
      [ToolOutput.AUDIO]: 'Audio',
      [ToolOutput.OTHER]: 'Other'
    };
    return labels[output] || output;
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

  cancel(): void {
    this.router.navigate(['/tools/list']);
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.form.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  getFieldError(fieldName: string): string {
    const field = this.form.get(fieldName);
    if (field && field.errors) {
      if (field.errors['required']) return 'This field is required';
      if (field.errors['maxlength']) return `Maximum ${field.errors['maxlength'].requiredLength} characters`;
      if (field.errors['min']) return `Minimum value: ${field.errors['min'].min}`;
    }
    return '';
  }
}
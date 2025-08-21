import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToolService } from '../../tool-managment/tool.service';

@Component({
  selector: 'app-add-edit',
  templateUrl: './add-edit.component.html',
  styleUrls: ['./add-edit.component.css']
})
export class AddEditComponent implements OnInit {
  toolForm!: FormGroup;
  id?: number;
  isEditMode = false;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private toolService: ToolService
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.id = +idParam;
      this.isEditMode = true;
    }

    this.toolForm = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(255)]],
      description: ['', Validators.maxLength(2000)]
    });

    if (this.isEditMode && this.id) {
      this.toolService.getById(this.id).subscribe({
        next: tool => this.toolForm.patchValue(tool),
        error: err => console.error('Erreur chargement outil', err)
      });
    }
  }

onSubmit(): void {
    if (this.toolForm.invalid) return;

    if (this.isEditMode && this.id) {
      this.toolService.update(this.id, this.toolForm.value).subscribe({
        next: () => this.router.navigate(['/tools']),
        error: err => console.error('Erreur mise à jour', err)
      });
    } else {
      this.toolService.create(this.toolForm.value).subscribe({
        next: () => this.router.navigate(['/tools']),
        error: err => console.error('Erreur création', err)
      });
    }
  }

  onCancel(): void {
    this.router.navigate(['/tools']);
  }
}
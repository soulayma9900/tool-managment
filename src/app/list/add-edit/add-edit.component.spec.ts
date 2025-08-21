import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterTestingModule } from '@angular/router/testing';
import { AddEditComponent } from './add-edit.component';
import { ToolService } from '../../tool-managment/tool.service';
import { of } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';

describe('AddEditComponent', () => {
  let component: AddEditComponent;
  let fixture: ComponentFixture<AddEditComponent>;
  let toolServiceMock: any;
  let router: Router;

  beforeEach(async () => {
    toolServiceMock = {
      getById: jasmine.createSpy('getById').and.returnValue(of({ name: 'Test Tool', description: 'Desc' })),
      create: jasmine.createSpy('create').and.returnValue(of({})),
      update: jasmine.createSpy('update').and.returnValue(of({}))
    };

    await TestBed.configureTestingModule({
      declarations: [AddEditComponent],
      imports: [ReactiveFormsModule, RouterTestingModule],
      providers: [
        { provide: ToolService, useValue: toolServiceMock },
        { provide: ActivatedRoute, useValue: { snapshot: { paramMap: { get: () => null } } } }
      ]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddEditComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize the form', () => {
    expect(component.toolForm).toBeDefined();
    expect(component.toolForm.controls['name']).toBeDefined();
    expect(component.toolForm.controls['description']).toBeDefined();
  });

  it('should call create on submit when adding a new tool', () => {
    spyOn(router, 'navigate');
    component.toolForm.setValue({ name: 'New Tool', description: 'Description' });
    component.onSubmit();
    expect(toolServiceMock.create).toHaveBeenCalledWith({ name: 'New Tool', description: 'Description' });
    expect(router.navigate).toHaveBeenCalledWith(['/tools']);
  });

  it('should call update on submit when editing a tool', () => {
    spyOn(router, 'navigate');
    component.isEditMode = true;
    component.id = 1;
    component.toolForm.setValue({ name: 'Updated Tool', description: 'Updated Desc' });
    component.onSubmit();
    expect(toolServiceMock.update).toHaveBeenCalledWith(1, { name: 'Updated Tool', description: 'Updated Desc' });
    expect(router.navigate).toHaveBeenCalledWith(['/tools']);
  });

  it('should not call service if form is invalid', () => {
    component.toolForm.setValue({ name: '', description: '' });
    component.onSubmit();
    expect(toolServiceMock.create).not.toHaveBeenCalled();
    expect(toolServiceMock.update).not.toHaveBeenCalled();
  });

  it('should navigate back on cancel', () => {
    spyOn(router, 'navigate');
    component.onCancel();
    expect(router.navigate).toHaveBeenCalledWith(['/tools']);
  });
});
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ListComponent } from './list.component';
import { ToolService } from '../../tool-managment/tool.service';
import { RouterTestingModule } from '@angular/router/testing';
import { of } from 'rxjs';
import { Router } from '@angular/router';
import { By } from '@angular/platform-browser';

describe('ListComponent', () => {
  let component: ListComponent;
  let fixture: ComponentFixture<ListComponent>;
  let toolServiceMock: any;
  let router: Router;

  beforeEach(async () => {
    toolServiceMock = {
      getAll: jasmine.createSpy('getAll').and.returnValue(of([
        { id: 1, name: 'Tool 1', description: 'Desc 1' },
        { id: 2, name: 'Tool 2', description: 'Desc 2' }
      ])),
      delete: jasmine.createSpy('delete').and.returnValue(of({}))
    };

    await TestBed.configureTestingModule({
      declarations: [ListComponent],
      imports: [RouterTestingModule],
      providers: [
        { provide: ToolService, useValue: toolServiceMock }
      ]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ListComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should load tools on init', () => {
    expect(component.tools.length).toBe(2);
    expect(toolServiceMock.getAll).toHaveBeenCalled();
  });

  it('should navigate to add tool page', () => {
    spyOn(router, 'navigate');
    component.onAdd();
    expect(router.navigate).toHaveBeenCalledWith(['/tools/add']);
  });

  it('should navigate to edit tool page', () => {
    spyOn(router, 'navigate');
    const tool = { id: 1, name: 'Tool 1', description: 'Desc 1' };
    component.onEdit(tool);
    expect(router.navigate).toHaveBeenCalledWith(['/tools/edit', 1]);
  });

  it('should call delete and reload tools', () => {
    spyOn(window, 'confirm').and.returnValue(true);
    component.onDelete(1);
    expect(toolServiceMock.delete).toHaveBeenCalledWith(1);
  });

  it('should not call delete if cancelled', () => {
    spyOn(window, 'confirm').and.returnValue(false);
    component.onDelete(1);
    expect(toolServiceMock.delete).not.toHaveBeenCalled();
  });
});

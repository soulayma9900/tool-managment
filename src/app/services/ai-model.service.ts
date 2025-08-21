import { Injectable } from '@angular/core';

export interface AIModel {
  id: number;
  name: string;
  displayName: string;
  description?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AIModelService {
  private aiModels: AIModel[] = [
    { id: 1, name: 'gpt-4o', displayName: 'GPT-4o' },
    { id: 2, name: 'gpt-4-turbo', displayName: 'GPT-4 Turbo' },
    { id: 3, name: 'gpt4.1-nano', displayName: 'GPT-4.1 Nano' },
    { id: 4, name: 'gpt-4.1-mini0', displayName: 'GPT-4.1 Mini0' },
    { id: 5, name: 'gpt-4.1-mini', displayName: 'GPT-4.1 Mini' },
    { id: 6, name: 'gpt-4-turbo-preview', displayName: 'GPT-4 Turbo Preview' },
    { id: 7, name: 'gpt-4-111036-preview', displayName: 'GPT-4 111036 Preview' }
  ];

  constructor() { }

  getAllModels(): AIModel[] {
    return this.aiModels;
  }

  getModelById(id: number): AIModel | undefined {
    return this.aiModels.find(model => model.id === id);
  }

  getModelByName(name: string): AIModel | undefined {
    return this.aiModels.find(model => model.name === name);
  }
}

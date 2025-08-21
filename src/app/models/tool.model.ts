export enum ToolCategory {
  TEXT_TO_TEXT = 'TEXT_TO_TEXT',
  TEXT_TO_IMAGE = 'TEXT_TO_IMAGE',
  TEXT_TO_AUDIO = 'TEXT_TO_AUDIO',
  IMAGE_TO_TEXT = 'IMAGE_TO_TEXT',
  AUDIO_TO_TEXT = 'AUDIO_TO_TEXT',
  CODE_GENERATION = 'CODE_GENERATION',
  DATA_ANALYSIS = 'DATA_ANALYSIS'
}

export enum ToolOutput {
  TEXT = 'TEXT',
  IMAGE = 'IMAGE',
  JSON = 'JSON',
  HTML = 'HTML',
  MARKDOWN = 'MARKDOWN',
  AUDIO = 'AUDIO',
  OTHER = 'OTHER'
}

export enum ToolStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  IN_DEVELOPMENT = 'IN_DEVELOPMENT',
  DEPRECATED = 'DEPRECATED'
}

export interface Tool {
  id?: number;
  name: string;
  description?: string;
  category: ToolCategory;
  outputType: ToolOutput;
  status: ToolStatus;
  prompt: string;
  promptVersion?: string;
  htmlForm?: string;
  iconPath?: string;
  aiModelId: number;
  aiModelName?: string;
  createdDate?: Date;
  lastModifiedDate?: Date;
}

export interface ToolCreateRequest {
  name: string;
  description?: string;
  category: ToolCategory;
  outputType: ToolOutput;
  status: ToolStatus;
  prompt: string;
  promptVersion?: string;
  htmlForm?: string;
  iconPath?: string;
  aiModelId: number;
}

export interface ToolUpdateRequest {
  id: number;
  name?: string;
  description?: string;
  category?: ToolCategory;
  outputType?: ToolOutput;
  status?: ToolStatus;
  prompt?: string;
  promptVersion?: string;
  htmlForm?: string;
  iconPath?: string;
  aiModelId?: number;
}

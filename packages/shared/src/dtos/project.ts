import { ProjectStatus, TaskPriority, TaskStatus } from '../enums';
import { DateTimeString, JsonValue } from '../scalars';

export interface ProjectDto {
  id: string;
  name: string;
  description?: string | null;
  status: ProjectStatus;
  clientId: string;
  createdAt: DateTimeString;
  updatedAt: DateTimeString;
}

export interface TaskDto {
  id: string;
  title: string;
  description?: string | null;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate?: DateTimeString | null;
  projectId: string;
  createdAt: DateTimeString;
  updatedAt: DateTimeString;
}

export interface CredentialDto {
  id: string;
  name: string;
  type: string;
  login?: string | null;
  encryptedValue: string;
  encryptionMeta?: JsonValue | null;
  projectId: string;
  createdAt: DateTimeString;
  updatedAt: DateTimeString;
}
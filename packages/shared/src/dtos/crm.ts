import { ClientStatus, ClientType } from '../enums';
import { DateTimeString, JsonValue } from '../scalars';

export interface ClientDto {
  id: string;
  name: string;
  type: ClientType;
  status: ClientStatus;
  email?: string | null;
  phone?: string | null;
  address?: string | null;
  vatNumber?: string | null;
  externalLinks?: JsonValue | null;
  createdAt: DateTimeString;
  updatedAt: DateTimeString;
}

export interface ContactDto {
  id: string;
  name: string;
  role?: string | null;
  email?: string | null;
  phone?: string | null;
  clientId: string;
  createdAt: DateTimeString;
  updatedAt: DateTimeString;
}

export interface ClientNoteDto {
  id: string;
  clientId: string;
  content: string;
  createdAt: DateTimeString;
}

export interface ReminderDto {
  id: string;
  clientId?: string | null;
  title: string;
  dueAt: DateTimeString;
  isDone: boolean;
  projectId?: string | null;
  invoiceId?: string | null;
  createdAt: DateTimeString;
  updatedAt: DateTimeString;
}
import { EventSource, EventType } from '../enums';
import { DateTimeString, JsonValue } from '../scalars';

export interface EventDto {
  id: string;
  title: string;
  start: DateTimeString;
  end: DateTimeString;
  type: EventType;
  source: EventSource;
  externalId?: string | null;
  externalUrl?: string | null;
  clientId?: string | null;
  projectId?: string | null;
  taskId?: string | null;
  courseMaterialId?: string | null;
  createdAt: DateTimeString;
  updatedAt: DateTimeString;
}

export interface CourseEventMetaDto {
  eventId: string;
  isSigned: boolean;
  materialsSent: boolean;
  isBilled: boolean;
  room?: string | null;
  className?: string | null;
  visioLink?: string | null;
  updatedAt: DateTimeString;
}

export interface CourseMaterialDto {
  id: string;
  name: string;
  slidesUrl?: string | null;
  repoUrl?: string | null;
  exercises?: JsonValue | null;
  createdAt: DateTimeString;
  updatedAt: DateTimeString;
}
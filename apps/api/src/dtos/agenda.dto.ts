import {
  IsBoolean,
  IsDateString,
  IsEnum,
  IsOptional,
  IsString,
} from 'class-validator';
import { EventSource, EventType } from '@colearn/shared';

export class CreateEventRequestDto {
  @IsString()
  title!: string;

  @IsDateString()
  start!: string;

  @IsDateString()
  end!: string;

  @IsEnum(EventType)
  type!: EventType;

  @IsOptional()
  @IsEnum(EventSource)
  source?: EventSource;

  @IsOptional()
  @IsString()
  externalId?: string | null;

  @IsOptional()
  @IsString()
  externalUrl?: string | null;

  @IsOptional()
  @IsString()
  clientId?: string | null;

  @IsOptional()
  @IsString()
  projectId?: string | null;

  @IsOptional()
  @IsString()
  taskId?: string | null;

  @IsOptional()
  @IsString()
  courseMaterialId?: string | null;
}

export class UpdateEventRequestDto {
  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsDateString()
  start?: string;

  @IsOptional()
  @IsDateString()
  end?: string;

  @IsOptional()
  @IsEnum(EventType)
  type?: EventType;

  @IsOptional()
  @IsEnum(EventSource)
  source?: EventSource;

  @IsOptional()
  @IsString()
  externalId?: string | null;

  @IsOptional()
  @IsString()
  externalUrl?: string | null;

  @IsOptional()
  @IsString()
  clientId?: string | null;

  @IsOptional()
  @IsString()
  projectId?: string | null;

  @IsOptional()
  @IsString()
  taskId?: string | null;

  @IsOptional()
  @IsString()
  courseMaterialId?: string | null;
}

export class CreateCourseMaterialRequestDto {
  @IsString()
  name!: string;

  @IsOptional()
  @IsString()
  slidesUrl?: string | null;

  @IsOptional()
  @IsString()
  repoUrl?: string | null;

  @IsOptional()
  exercises?: Record<string, unknown> | null;
}

export class UpdateCourseMaterialRequestDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  slidesUrl?: string | null;

  @IsOptional()
  @IsString()
  repoUrl?: string | null;

  @IsOptional()
  exercises?: Record<string, unknown> | null;
}

export class CreateCourseEventMetaRequestDto {
  @IsString()
  eventId!: string;

  @IsOptional()
  @IsBoolean()
  isSigned?: boolean;

  @IsOptional()
  @IsBoolean()
  materialsSent?: boolean;

  @IsOptional()
  @IsBoolean()
  isBilled?: boolean;

  @IsOptional()
  @IsString()
  room?: string | null;

  @IsOptional()
  @IsString()
  className?: string | null;

  @IsOptional()
  @IsString()
  visioLink?: string | null;
}

export class UpdateCourseEventMetaRequestDto {
  @IsOptional()
  @IsBoolean()
  isSigned?: boolean;

  @IsOptional()
  @IsBoolean()
  materialsSent?: boolean;

  @IsOptional()
  @IsBoolean()
  isBilled?: boolean;

  @IsOptional()
  @IsString()
  room?: string | null;

  @IsOptional()
  @IsString()
  className?: string | null;

  @IsOptional()
  @IsString()
  visioLink?: string | null;
}

export enum ClientType {
  COMPANY = 'COMPANY',
  SCHOOL = 'SCHOOL',
  INDIVIDUAL = 'INDIVIDUAL',
}

export enum ClientStatus {
  LEAD = 'LEAD',
  NEGOTIATION = 'NEGOTIATION',
  ACTIVE = 'ACTIVE',
  ARCHIVED = 'ARCHIVED',
}

export enum ProjectStatus {
  TODO = 'TODO',
  IN_PROGRESS = 'IN_PROGRESS',
  VALIDATED = 'VALIDATED',
  DELIVERED = 'DELIVERED',
  MAINTENANCE = 'MAINTENANCE',
}

export enum TaskStatus {
  TODO = 'TODO',
  DOING = 'DOING',
  BLOCKED = 'BLOCKED',
  DONE = 'DONE',
}

export enum TaskPriority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  URGENT = 'URGENT',
}

export enum EventType {
  COURSE = 'COURSE',
  DEV_SPRINT = 'DEV_SPRINT',
  MEETING = 'MEETING',
  OTHER = 'OTHER',
}

export enum EventSource {
  MANUAL = 'MANUAL',
  GOOGLE = 'GOOGLE',
  HYPERPLANNING = 'HYPERPLANNING',
}

export enum InvoiceStatus {
  DRAFT = 'DRAFT',
  SENT = 'SENT',
  PAID = 'PAID',
  OVERDUE = 'OVERDUE',
  CANCELLED = 'CANCELLED',
}
import {
  Client,
  ClientNote,
  Contact,
  Contract,
  CourseEventMeta,
  CourseMaterial,
  Credential,
  Event,
  Expense,
  Invoice,
  InvoiceEvent,
  InvoiceLine,
  Prisma,
  Project,
  Reminder,
  Task,
} from '@prisma/client';
import {
  ClientDto,
  ClientNoteDto,
  ContactDto,
  ContractDto,
  CourseEventMetaDto,
  CourseMaterialDto,
  CredentialDto,
  EventDto,
  ExpenseDto,
  InvoiceDto,
  InvoiceEventDto,
  InvoiceLineDto,
  ProjectDto,
  JsonValue,
  ReminderDto,
  TaskDto,
} from '@colearn/shared';

const toDateTimeString = (value: Date): string => value.toISOString();

const toNullableDateTimeString = (value?: Date | null): string | null =>
  value ? value.toISOString() : null;

const toDecimalString = (value: Prisma.Decimal | number | string): string =>
  value.toString();

const toSharedJsonValue = (value: Prisma.JsonValue | null): JsonValue | null =>
  value as unknown as JsonValue | null;

export const mapClient = (client: Client): ClientDto => ({
  id: client.id,
  name: client.name,
  type: client.type as ClientDto['type'],
  status: client.status as ClientDto['status'],
  email: client.email,
  phone: client.phone,
  address: client.address,
  vatNumber: client.vatNumber,
  externalLinks: toSharedJsonValue(client.externalLinks),
  createdAt: toDateTimeString(client.createdAt),
  updatedAt: toDateTimeString(client.updatedAt),
});

export const mapContact = (contact: Contact): ContactDto => ({
  id: contact.id,
  name: contact.name,
  role: contact.role,
  email: contact.email,
  phone: contact.phone,
  clientId: contact.clientId,
  createdAt: toDateTimeString(contact.createdAt),
  updatedAt: toDateTimeString(contact.updatedAt),
});

export const mapClientNote = (note: ClientNote): ClientNoteDto => ({
  id: note.id,
  clientId: note.clientId,
  content: note.content,
  createdAt: toDateTimeString(note.createdAt),
});

export const mapReminder = (reminder: Reminder): ReminderDto => ({
  id: reminder.id,
  clientId: reminder.clientId,
  title: reminder.title,
  dueAt: toDateTimeString(reminder.dueAt),
  isDone: reminder.isDone,
  projectId: reminder.projectId,
  invoiceId: reminder.invoiceId,
  createdAt: toDateTimeString(reminder.createdAt),
  updatedAt: toDateTimeString(reminder.updatedAt),
});

export const mapProject = (project: Project): ProjectDto => ({
  id: project.id,
  name: project.name,
  description: project.description,
  status: project.status as ProjectDto['status'],
  clientId: project.clientId,
  createdAt: toDateTimeString(project.createdAt),
  updatedAt: toDateTimeString(project.updatedAt),
});

export const mapTask = (task: Task): TaskDto => ({
  id: task.id,
  title: task.title,
  description: task.description,
  status: task.status as TaskDto['status'],
  priority: task.priority as TaskDto['priority'],
  dueDate: toNullableDateTimeString(task.dueDate),
  projectId: task.projectId,
  createdAt: toDateTimeString(task.createdAt),
  updatedAt: toDateTimeString(task.updatedAt),
});

export const mapCredential = (credential: Credential): CredentialDto => ({
  id: credential.id,
  name: credential.name,
  type: credential.type,
  login: credential.login,
  encryptedValue: credential.encryptedValue,
  encryptionMeta: toSharedJsonValue(credential.encryptionMeta),
  projectId: credential.projectId,
  createdAt: toDateTimeString(credential.createdAt),
  updatedAt: toDateTimeString(credential.updatedAt),
});

export const mapEvent = (event: Event): EventDto => ({
  id: event.id,
  title: event.title,
  start: toDateTimeString(event.start),
  end: toDateTimeString(event.end),
  type: event.type as EventDto['type'],
  source: event.source as EventDto['source'],
  externalId: event.externalId,
  externalUrl: event.externalUrl,
  clientId: event.clientId,
  projectId: event.projectId,
  taskId: event.taskId,
  courseMaterialId: event.courseMaterialId,
  createdAt: toDateTimeString(event.createdAt),
  updatedAt: toDateTimeString(event.updatedAt),
});

export const mapCourseMaterial = (
  material: CourseMaterial,
): CourseMaterialDto => ({
  id: material.id,
  name: material.name,
  slidesUrl: material.slidesUrl,
  repoUrl: material.repoUrl,
  exercises: toSharedJsonValue(material.exercises),
  createdAt: toDateTimeString(material.createdAt),
  updatedAt: toDateTimeString(material.updatedAt),
});

export const mapCourseEventMeta = (
  meta: CourseEventMeta,
): CourseEventMetaDto => ({
  eventId: meta.eventId,
  isSigned: meta.isSigned,
  materialsSent: meta.materialsSent,
  isBilled: meta.isBilled,
  room: meta.room,
  className: meta.className,
  visioLink: meta.visioLink,
  updatedAt: toDateTimeString(meta.updatedAt),
});

export const mapInvoice = (invoice: Invoice): InvoiceDto => ({
  id: invoice.id,
  number: invoice.number,
  currency: invoice.currency,
  amount: toDecimalString(invoice.amount),
  vat: toDecimalString(invoice.vat),
  total: toDecimalString(invoice.total),
  issuedAt: toDateTimeString(invoice.issuedAt),
  dueDate: toDateTimeString(invoice.dueDate),
  paidAt: toNullableDateTimeString(invoice.paidAt),
  status: invoice.status as InvoiceDto['status'],
  shineId: invoice.shineId,
  clientId: invoice.clientId,
  projectId: invoice.projectId,
  createdAt: toDateTimeString(invoice.createdAt),
  updatedAt: toDateTimeString(invoice.updatedAt),
});

export const mapInvoiceLine = (line: InvoiceLine): InvoiceLineDto => ({
  id: line.id,
  invoiceId: line.invoiceId,
  label: line.label,
  quantity: toDecimalString(line.quantity),
  unit: line.unit,
  unitPrice: toDecimalString(line.unitPrice),
  vatRate: line.vatRate ? toDecimalString(line.vatRate) : null,
  total: toDecimalString(line.total),
  eventId: line.eventId,
  projectId: line.projectId,
});

export const mapInvoiceEvent = (
  invoiceEvent: InvoiceEvent,
): InvoiceEventDto => ({
  invoiceId: invoiceEvent.invoiceId,
  eventId: invoiceEvent.eventId,
});

export const mapExpense = (expense: Expense): ExpenseDto => ({
  id: expense.id,
  description: expense.description,
  amount: toDecimalString(expense.amount),
  currency: expense.currency,
  date: toDateTimeString(expense.date),
  category: expense.category,
  shineId: expense.shineId,
  projectId: expense.projectId,
  createdAt: toDateTimeString(expense.createdAt),
});

export const mapContract = (contract: Contract): ContractDto => ({
  id: contract.id,
  title: contract.title,
  filePath: contract.filePath,
  signedAt: toNullableDateTimeString(contract.signedAt),
  expiresAt: toNullableDateTimeString(contract.expiresAt),
  clientId: contract.clientId,
  createdAt: toDateTimeString(contract.createdAt),
  updatedAt: toDateTimeString(contract.updatedAt),
});

export const toDateValue = (value?: string): Date | undefined => {
  if (value === undefined) {
    return undefined;
  }
  return new Date(value);
};

export const toNullableDateValue = (
  value?: string | null,
): Date | null | undefined => {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return new Date(value);
};

export const toJsonInput = (
  value?: Record<string, unknown> | null,
): Prisma.InputJsonValue | typeof Prisma.JsonNull | undefined => {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return Prisma.JsonNull;
  }
  return value as Prisma.InputJsonValue;
};

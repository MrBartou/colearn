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
import {
  serializeDateTime,
  serializeDecimal,
  serializeNullableDateTime,
} from '../common/serialization';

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
  createdAt: serializeDateTime(client.createdAt),
  updatedAt: serializeDateTime(client.updatedAt),
});

export const mapContact = (contact: Contact): ContactDto => ({
  id: contact.id,
  name: contact.name,
  role: contact.role,
  email: contact.email,
  phone: contact.phone,
  clientId: contact.clientId,
  createdAt: serializeDateTime(contact.createdAt),
  updatedAt: serializeDateTime(contact.updatedAt),
});

export const mapClientNote = (note: ClientNote): ClientNoteDto => ({
  id: note.id,
  clientId: note.clientId,
  content: note.content,
  createdAt: serializeDateTime(note.createdAt),
});

export const mapReminder = (reminder: Reminder): ReminderDto => ({
  id: reminder.id,
  clientId: reminder.clientId,
  title: reminder.title,
  dueAt: serializeDateTime(reminder.dueAt),
  isDone: reminder.isDone,
  projectId: reminder.projectId,
  invoiceId: reminder.invoiceId,
  createdAt: serializeDateTime(reminder.createdAt),
  updatedAt: serializeDateTime(reminder.updatedAt),
});

export const mapProject = (project: Project): ProjectDto => ({
  id: project.id,
  name: project.name,
  description: project.description,
  status: project.status as ProjectDto['status'],
  clientId: project.clientId,
  createdAt: serializeDateTime(project.createdAt),
  updatedAt: serializeDateTime(project.updatedAt),
});

export const mapTask = (task: Task): TaskDto => ({
  id: task.id,
  title: task.title,
  description: task.description,
  status: task.status as TaskDto['status'],
  priority: task.priority as TaskDto['priority'],
  dueDate: serializeNullableDateTime(task.dueDate),
  projectId: task.projectId,
  createdAt: serializeDateTime(task.createdAt),
  updatedAt: serializeDateTime(task.updatedAt),
});

export const mapCredential = (credential: Credential): CredentialDto => ({
  id: credential.id,
  name: credential.name,
  type: credential.type,
  login: credential.login,
  encryptedValue: credential.encryptedValue,
  encryptionMeta: toSharedJsonValue(credential.encryptionMeta),
  projectId: credential.projectId,
  createdAt: serializeDateTime(credential.createdAt),
  updatedAt: serializeDateTime(credential.updatedAt),
});

export const mapEvent = (event: Event): EventDto => ({
  id: event.id,
  title: event.title,
  start: serializeDateTime(event.start),
  end: serializeDateTime(event.end),
  type: event.type as EventDto['type'],
  source: event.source as EventDto['source'],
  externalId: event.externalId,
  externalUrl: event.externalUrl,
  clientId: event.clientId,
  projectId: event.projectId,
  taskId: event.taskId,
  courseMaterialId: event.courseMaterialId,
  createdAt: serializeDateTime(event.createdAt),
  updatedAt: serializeDateTime(event.updatedAt),
});

export const mapCourseMaterial = (
  material: CourseMaterial,
): CourseMaterialDto => ({
  id: material.id,
  name: material.name,
  slidesUrl: material.slidesUrl,
  repoUrl: material.repoUrl,
  exercises: toSharedJsonValue(material.exercises),
  createdAt: serializeDateTime(material.createdAt),
  updatedAt: serializeDateTime(material.updatedAt),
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
  updatedAt: serializeDateTime(meta.updatedAt),
});

export const mapInvoice = (invoice: Invoice): InvoiceDto => ({
  id: invoice.id,
  number: invoice.number,
  currency: invoice.currency,
  amount: serializeDecimal(invoice.amount),
  vat: serializeDecimal(invoice.vat),
  total: serializeDecimal(invoice.total),
  issuedAt: serializeDateTime(invoice.issuedAt),
  dueDate: serializeDateTime(invoice.dueDate),
  paidAt: serializeNullableDateTime(invoice.paidAt),
  status: invoice.status as InvoiceDto['status'],
  shineId: invoice.shineId,
  clientId: invoice.clientId,
  projectId: invoice.projectId,
  createdAt: serializeDateTime(invoice.createdAt),
  updatedAt: serializeDateTime(invoice.updatedAt),
});

export const mapInvoiceLine = (line: InvoiceLine): InvoiceLineDto => ({
  id: line.id,
  invoiceId: line.invoiceId,
  label: line.label,
  quantity: serializeDecimal(line.quantity),
  unit: line.unit,
  unitPrice: serializeDecimal(line.unitPrice),
  vatRate: line.vatRate ? serializeDecimal(line.vatRate) : null,
  total: serializeDecimal(line.total),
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
  amount: serializeDecimal(expense.amount),
  currency: expense.currency,
  date: serializeDateTime(expense.date),
  category: expense.category,
  shineId: expense.shineId,
  projectId: expense.projectId,
  createdAt: serializeDateTime(expense.createdAt),
});

export const mapContract = (contract: Contract): ContractDto => ({
  id: contract.id,
  title: contract.title,
  filePath: contract.filePath,
  signedAt: serializeNullableDateTime(contract.signedAt),
  expiresAt: serializeNullableDateTime(contract.expiresAt),
  clientId: contract.clientId,
  createdAt: serializeDateTime(contract.createdAt),
  updatedAt: serializeDateTime(contract.updatedAt),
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

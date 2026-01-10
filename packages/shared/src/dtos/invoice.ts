import { InvoiceStatus } from '../enums';
import { DateTimeString, DecimalString } from '../scalars';

export interface InvoiceDto {
  id: string;
  number: string;
  currency: string;
  amount: DecimalString;
  vat: DecimalString;
  total: DecimalString;
  issuedAt: DateTimeString;
  dueDate: DateTimeString;
  paidAt?: DateTimeString | null;
  status: InvoiceStatus;
  shineId?: string | null;
  clientId: string;
  projectId?: string | null;
  createdAt: DateTimeString;
  updatedAt: DateTimeString;
}

export interface InvoiceLineDto {
  id: string;
  invoiceId: string;
  label: string;
  quantity: DecimalString;
  unit: string;
  unitPrice: DecimalString;
  vatRate?: DecimalString | null;
  total: DecimalString;
  eventId?: string | null;
  projectId?: string | null;
}

export interface InvoiceEventDto {
  invoiceId: string;
  eventId: string;
}

export interface ExpenseDto {
  id: string;
  description: string;
  amount: DecimalString;
  currency: string;
  date: DateTimeString;
  category: string;
  shineId?: string | null;
  projectId?: string | null;
  createdAt: DateTimeString;
}
import {
  IsDateString,
  IsEnum,
  IsNumberString,
  IsOptional,
  IsString,
} from 'class-validator';
import { InvoiceStatus } from '@colearn/shared';

export class CreateInvoiceRequestDto {
  @IsString()
  number!: string;

  @IsOptional()
  @IsString()
  currency?: string;

  @IsNumberString()
  amount!: string;

  @IsNumberString()
  vat!: string;

  @IsNumberString()
  total!: string;

  @IsOptional()
  @IsDateString()
  issuedAt?: string;

  @IsDateString()
  dueDate!: string;

  @IsOptional()
  @IsDateString()
  paidAt?: string | null;

  @IsOptional()
  @IsEnum(InvoiceStatus)
  status?: InvoiceStatus;

  @IsOptional()
  @IsString()
  shineId?: string | null;

  @IsString()
  clientId!: string;

  @IsOptional()
  @IsString()
  projectId?: string | null;
}

export class UpdateInvoiceRequestDto {
  @IsOptional()
  @IsString()
  number?: string;

  @IsOptional()
  @IsString()
  currency?: string;

  @IsOptional()
  @IsNumberString()
  amount?: string;

  @IsOptional()
  @IsNumberString()
  vat?: string;

  @IsOptional()
  @IsNumberString()
  total?: string;

  @IsOptional()
  @IsDateString()
  issuedAt?: string;

  @IsOptional()
  @IsDateString()
  dueDate?: string;

  @IsOptional()
  @IsDateString()
  paidAt?: string | null;

  @IsOptional()
  @IsEnum(InvoiceStatus)
  status?: InvoiceStatus;

  @IsOptional()
  @IsString()
  shineId?: string | null;

  @IsOptional()
  @IsString()
  clientId?: string;

  @IsOptional()
  @IsString()
  projectId?: string | null;
}

export class CreateInvoiceLineRequestDto {
  @IsString()
  invoiceId!: string;

  @IsString()
  label!: string;

  @IsNumberString()
  quantity!: string;

  @IsOptional()
  @IsString()
  unit?: string;

  @IsNumberString()
  unitPrice!: string;

  @IsOptional()
  @IsNumberString()
  vatRate?: string | null;

  @IsNumberString()
  total!: string;

  @IsOptional()
  @IsString()
  eventId?: string | null;

  @IsOptional()
  @IsString()
  projectId?: string | null;
}

export class UpdateInvoiceLineRequestDto {
  @IsOptional()
  @IsString()
  invoiceId?: string;

  @IsOptional()
  @IsString()
  label?: string;

  @IsOptional()
  @IsNumberString()
  quantity?: string;

  @IsOptional()
  @IsString()
  unit?: string;

  @IsOptional()
  @IsNumberString()
  unitPrice?: string;

  @IsOptional()
  @IsNumberString()
  vatRate?: string | null;

  @IsOptional()
  @IsNumberString()
  total?: string;

  @IsOptional()
  @IsString()
  eventId?: string | null;

  @IsOptional()
  @IsString()
  projectId?: string | null;
}

export class CreateInvoiceEventRequestDto {
  @IsString()
  invoiceId!: string;

  @IsString()
  eventId!: string;
}

export class UpdateInvoiceEventRequestDto {}

export class CreateExpenseRequestDto {
  @IsString()
  description!: string;

  @IsNumberString()
  amount!: string;

  @IsOptional()
  @IsString()
  currency?: string;

  @IsDateString()
  date!: string;

  @IsString()
  category!: string;

  @IsOptional()
  @IsString()
  shineId?: string | null;

  @IsOptional()
  @IsString()
  projectId?: string | null;
}

export class UpdateExpenseRequestDto {
  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsNumberString()
  amount?: string;

  @IsOptional()
  @IsString()
  currency?: string;

  @IsOptional()
  @IsDateString()
  date?: string;

  @IsOptional()
  @IsString()
  category?: string;

  @IsOptional()
  @IsString()
  shineId?: string | null;

  @IsOptional()
  @IsString()
  projectId?: string | null;
}

import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import {
  ExpenseDto,
  InvoiceDto,
  InvoiceEventDto,
  InvoiceLineDto,
} from '@colearn/shared';
import { PrismaService } from '../prisma/prisma.service';
import {
  mapExpense,
  mapInvoice,
  mapInvoiceEvent,
  mapInvoiceLine,
  toDateValue,
  toNullableDateValue,
} from '../mappers/shared-mappers';
import {
  CreateExpenseRequestDto,
  CreateInvoiceLineRequestDto,
  CreateInvoiceRequestDto,
  CreateInvoiceEventRequestDto,
  UpdateExpenseRequestDto,
  UpdateInvoiceLineRequestDto,
  UpdateInvoiceRequestDto,
} from '../dtos/finance.dto';

@Injectable()
export class FinanceService {
  constructor(private readonly prisma: PrismaService) {}

  listInvoices(): Promise<InvoiceDto[]> {
    return this.prisma.invoice.findMany().then((invoices) => {
      return invoices.map(mapInvoice);
    });
  }

  getInvoice(id: string): Promise<InvoiceDto | null> {
    return this.prisma.invoice
      .findUnique({ where: { id } })
      .then((invoice) => (invoice ? mapInvoice(invoice) : null));
  }

  createInvoice(data: CreateInvoiceRequestDto): Promise<InvoiceDto> {
    const prismaData: Prisma.InvoiceCreateInput = {
      number: data.number,
      currency: data.currency,
      amount: data.amount,
      vat: data.vat,
      total: data.total,
      issuedAt: data.issuedAt ? new Date(data.issuedAt) : undefined,
      dueDate: new Date(data.dueDate),
      paidAt: toNullableDateValue(data.paidAt),
      status: data.status,
      shineId: data.shineId,
      client: { connect: { id: data.clientId } },
      ...(data.projectId
        ? { project: { connect: { id: data.projectId } } }
        : {}),
    };
    return this.prisma.invoice.create({ data: prismaData }).then(mapInvoice);
  }

  updateInvoice(
    id: string,
    data: UpdateInvoiceRequestDto,
  ): Promise<InvoiceDto> {
    const prismaData: Prisma.InvoiceUpdateInput = {
      number: data.number,
      currency: data.currency,
      amount: data.amount,
      vat: data.vat,
      total: data.total,
      issuedAt: toDateValue(data.issuedAt),
      dueDate: toDateValue(data.dueDate),
      paidAt: toNullableDateValue(data.paidAt),
      status: data.status,
      shineId: data.shineId,
      ...(data.clientId ? { client: { connect: { id: data.clientId } } } : {}),
      ...(data.projectId === null
        ? { project: { disconnect: true } }
        : data.projectId
          ? { project: { connect: { id: data.projectId } } }
          : {}),
    };
    return this.prisma.invoice
      .update({ where: { id }, data: prismaData })
      .then(mapInvoice);
  }

  deleteInvoice(id: string): Promise<InvoiceDto> {
    return this.prisma.invoice.delete({ where: { id } }).then(mapInvoice);
  }

  listInvoiceLines(): Promise<InvoiceLineDto[]> {
    return this.prisma.invoiceLine
      .findMany()
      .then((lines) => lines.map(mapInvoiceLine));
  }

  getInvoiceLine(id: string): Promise<InvoiceLineDto | null> {
    return this.prisma.invoiceLine
      .findUnique({ where: { id } })
      .then((line) => (line ? mapInvoiceLine(line) : null));
  }

  createInvoiceLine(
    data: CreateInvoiceLineRequestDto,
  ): Promise<InvoiceLineDto> {
    const prismaData: Prisma.InvoiceLineCreateInput = {
      invoice: { connect: { id: data.invoiceId } },
      label: data.label,
      quantity: data.quantity,
      unit: data.unit,
      unitPrice: data.unitPrice,
      vatRate: data.vatRate,
      total: data.total,
      ...(data.eventId ? { event: { connect: { id: data.eventId } } } : {}),
      ...(data.projectId
        ? { project: { connect: { id: data.projectId } } }
        : {}),
    };
    return this.prisma.invoiceLine
      .create({ data: prismaData })
      .then(mapInvoiceLine);
  }

  updateInvoiceLine(
    id: string,
    data: UpdateInvoiceLineRequestDto,
  ): Promise<InvoiceLineDto> {
    const prismaData: Prisma.InvoiceLineUpdateInput = {
      ...(data.invoiceId
        ? { invoice: { connect: { id: data.invoiceId } } }
        : {}),
      label: data.label,
      quantity: data.quantity,
      unit: data.unit,
      unitPrice: data.unitPrice,
      vatRate: data.vatRate,
      total: data.total,
      ...(data.eventId === null
        ? { event: { disconnect: true } }
        : data.eventId
          ? { event: { connect: { id: data.eventId } } }
          : {}),
      ...(data.projectId === null
        ? { project: { disconnect: true } }
        : data.projectId
          ? { project: { connect: { id: data.projectId } } }
          : {}),
    };
    return this.prisma.invoiceLine
      .update({ where: { id }, data: prismaData })
      .then(mapInvoiceLine);
  }

  deleteInvoiceLine(id: string): Promise<InvoiceLineDto> {
    return this.prisma.invoiceLine
      .delete({ where: { id } })
      .then(mapInvoiceLine);
  }

  listInvoiceEvents(): Promise<InvoiceEventDto[]> {
    return this.prisma.invoiceEvent
      .findMany()
      .then((events) => events.map(mapInvoiceEvent));
  }

  getInvoiceEvent(
    invoiceId: string,
    eventId: string,
  ): Promise<InvoiceEventDto | null> {
    return this.prisma.invoiceEvent
      .findUnique({
        where: {
          invoiceId_eventId: {
            invoiceId,
            eventId,
          },
        },
      })
      .then((event) => (event ? mapInvoiceEvent(event) : null));
  }

  createInvoiceEvent(
    data: CreateInvoiceEventRequestDto,
  ): Promise<InvoiceEventDto> {
    const prismaData: Prisma.InvoiceEventCreateInput = {
      invoice: { connect: { id: data.invoiceId } },
      event: { connect: { id: data.eventId } },
    };
    return this.prisma.invoiceEvent
      .create({ data: prismaData })
      .then(mapInvoiceEvent);
  }

  updateInvoiceEvent(
    invoiceId: string,
    eventId: string,
  ): Promise<InvoiceEventDto> {
    return this.prisma.invoiceEvent
      .update({
        where: {
          invoiceId_eventId: {
            invoiceId,
            eventId,
          },
        },
        data: {},
      })
      .then(mapInvoiceEvent);
  }

  deleteInvoiceEvent(
    invoiceId: string,
    eventId: string,
  ): Promise<InvoiceEventDto> {
    return this.prisma.invoiceEvent
      .delete({
        where: {
          invoiceId_eventId: {
            invoiceId,
            eventId,
          },
        },
      })
      .then(mapInvoiceEvent);
  }

  listExpenses(): Promise<ExpenseDto[]> {
    return this.prisma.expense.findMany().then((expenses) => {
      return expenses.map(mapExpense);
    });
  }

  getExpense(id: string): Promise<ExpenseDto | null> {
    return this.prisma.expense
      .findUnique({ where: { id } })
      .then((expense) => (expense ? mapExpense(expense) : null));
  }

  createExpense(data: CreateExpenseRequestDto): Promise<ExpenseDto> {
    const prismaData: Prisma.ExpenseCreateInput = {
      description: data.description,
      amount: data.amount,
      currency: data.currency,
      date: new Date(data.date),
      category: data.category,
      shineId: data.shineId,
      ...(data.projectId
        ? { project: { connect: { id: data.projectId } } }
        : {}),
    };
    return this.prisma.expense.create({ data: prismaData }).then(mapExpense);
  }

  updateExpense(
    id: string,
    data: UpdateExpenseRequestDto,
  ): Promise<ExpenseDto> {
    const prismaData: Prisma.ExpenseUpdateInput = {
      description: data.description,
      amount: data.amount,
      currency: data.currency,
      date: toDateValue(data.date),
      category: data.category,
      shineId: data.shineId,
      ...(data.projectId === null
        ? { project: { disconnect: true } }
        : data.projectId
          ? { project: { connect: { id: data.projectId } } }
          : {}),
    };
    return this.prisma.expense
      .update({ where: { id }, data: prismaData })
      .then(mapExpense);
  }

  deleteExpense(id: string): Promise<ExpenseDto> {
    return this.prisma.expense.delete({ where: { id } }).then(mapExpense);
  }
}

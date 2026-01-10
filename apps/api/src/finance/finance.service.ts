import { Injectable } from '@nestjs/common';
import {
  Expense,
  Invoice,
  InvoiceEvent,
  InvoiceLine,
  Prisma,
} from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class FinanceService {
  constructor(private readonly prisma: PrismaService) {}

  listInvoices(): Promise<Invoice[]> {
    return this.prisma.invoice.findMany();
  }

  getInvoice(id: string): Promise<Invoice | null> {
    return this.prisma.invoice.findUnique({ where: { id } });
  }

  createInvoice(data: Prisma.InvoiceCreateInput): Promise<Invoice> {
    return this.prisma.invoice.create({ data });
  }

  updateInvoice(id: string, data: Prisma.InvoiceUpdateInput): Promise<Invoice> {
    return this.prisma.invoice.update({ where: { id }, data });
  }

  deleteInvoice(id: string): Promise<Invoice> {
    return this.prisma.invoice.delete({ where: { id } });
  }

  listInvoiceLines(): Promise<InvoiceLine[]> {
    return this.prisma.invoiceLine.findMany();
  }

  getInvoiceLine(id: string): Promise<InvoiceLine | null> {
    return this.prisma.invoiceLine.findUnique({ where: { id } });
  }

  createInvoiceLine(data: Prisma.InvoiceLineCreateInput): Promise<InvoiceLine> {
    return this.prisma.invoiceLine.create({ data });
  }

  updateInvoiceLine(
    id: string,
    data: Prisma.InvoiceLineUpdateInput,
  ): Promise<InvoiceLine> {
    return this.prisma.invoiceLine.update({ where: { id }, data });
  }

  deleteInvoiceLine(id: string): Promise<InvoiceLine> {
    return this.prisma.invoiceLine.delete({ where: { id } });
  }

  listInvoiceEvents(): Promise<InvoiceEvent[]> {
    return this.prisma.invoiceEvent.findMany();
  }

  getInvoiceEvent(
    invoiceId: string,
    eventId: string,
  ): Promise<InvoiceEvent | null> {
    return this.prisma.invoiceEvent.findUnique({
      where: {
        invoiceId_eventId: {
          invoiceId,
          eventId,
        },
      },
    });
  }

  createInvoiceEvent(
    data: Prisma.InvoiceEventCreateInput,
  ): Promise<InvoiceEvent> {
    return this.prisma.invoiceEvent.create({ data });
  }

  updateInvoiceEvent(
    invoiceId: string,
    eventId: string,
    data: Prisma.InvoiceEventUpdateInput,
  ): Promise<InvoiceEvent> {
    return this.prisma.invoiceEvent.update({
      where: {
        invoiceId_eventId: {
          invoiceId,
          eventId,
        },
      },
      data,
    });
  }

  deleteInvoiceEvent(
    invoiceId: string,
    eventId: string,
  ): Promise<InvoiceEvent> {
    return this.prisma.invoiceEvent.delete({
      where: {
        invoiceId_eventId: {
          invoiceId,
          eventId,
        },
      },
    });
  }

  listExpenses(): Promise<Expense[]> {
    return this.prisma.expense.findMany();
  }

  getExpense(id: string): Promise<Expense | null> {
    return this.prisma.expense.findUnique({ where: { id } });
  }

  createExpense(data: Prisma.ExpenseCreateInput): Promise<Expense> {
    return this.prisma.expense.create({ data });
  }

  updateExpense(id: string, data: Prisma.ExpenseUpdateInput): Promise<Expense> {
    return this.prisma.expense.update({ where: { id }, data });
  }

  deleteExpense(id: string): Promise<Expense> {
    return this.prisma.expense.delete({ where: { id } });
  }
}

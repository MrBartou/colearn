import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import {
  Expense,
  Invoice,
  InvoiceEvent,
  InvoiceLine,
  Prisma,
} from '@prisma/client';
import { FinanceService } from './finance.service';

@Controller('finance')
export class FinanceController {
  constructor(private readonly financeService: FinanceService) {}

  @Get('invoices')
  listInvoices(): Promise<Invoice[]> {
    return this.financeService.listInvoices();
  }

  @Get('invoices/:id')
  getInvoice(@Param('id') id: string): Promise<Invoice | null> {
    return this.financeService.getInvoice(id);
  }

  @Post('invoices')
  createInvoice(@Body() data: Prisma.InvoiceCreateInput): Promise<Invoice> {
    return this.financeService.createInvoice(data);
  }

  @Put('invoices/:id')
  updateInvoice(
    @Param('id') id: string,
    @Body() data: Prisma.InvoiceUpdateInput,
  ): Promise<Invoice> {
    return this.financeService.updateInvoice(id, data);
  }

  @Delete('invoices/:id')
  deleteInvoice(@Param('id') id: string): Promise<Invoice> {
    return this.financeService.deleteInvoice(id);
  }

  @Get('invoice-lines')
  listInvoiceLines(): Promise<InvoiceLine[]> {
    return this.financeService.listInvoiceLines();
  }

  @Get('invoice-lines/:id')
  getInvoiceLine(@Param('id') id: string): Promise<InvoiceLine | null> {
    return this.financeService.getInvoiceLine(id);
  }

  @Post('invoice-lines')
  createInvoiceLine(
    @Body() data: Prisma.InvoiceLineCreateInput,
  ): Promise<InvoiceLine> {
    return this.financeService.createInvoiceLine(data);
  }

  @Put('invoice-lines/:id')
  updateInvoiceLine(
    @Param('id') id: string,
    @Body() data: Prisma.InvoiceLineUpdateInput,
  ): Promise<InvoiceLine> {
    return this.financeService.updateInvoiceLine(id, data);
  }

  @Delete('invoice-lines/:id')
  deleteInvoiceLine(@Param('id') id: string): Promise<InvoiceLine> {
    return this.financeService.deleteInvoiceLine(id);
  }

  @Get('invoice-events')
  listInvoiceEvents(): Promise<InvoiceEvent[]> {
    return this.financeService.listInvoiceEvents();
  }

  @Get('invoice-events/:invoiceId/:eventId')
  getInvoiceEvent(
    @Param('invoiceId') invoiceId: string,
    @Param('eventId') eventId: string,
  ): Promise<InvoiceEvent | null> {
    return this.financeService.getInvoiceEvent(invoiceId, eventId);
  }

  @Post('invoice-events')
  createInvoiceEvent(
    @Body() data: Prisma.InvoiceEventCreateInput,
  ): Promise<InvoiceEvent> {
    return this.financeService.createInvoiceEvent(data);
  }

  @Put('invoice-events/:invoiceId/:eventId')
  updateInvoiceEvent(
    @Param('invoiceId') invoiceId: string,
    @Param('eventId') eventId: string,
    @Body() data: Prisma.InvoiceEventUpdateInput,
  ): Promise<InvoiceEvent> {
    return this.financeService.updateInvoiceEvent(invoiceId, eventId, data);
  }

  @Delete('invoice-events/:invoiceId/:eventId')
  deleteInvoiceEvent(
    @Param('invoiceId') invoiceId: string,
    @Param('eventId') eventId: string,
  ): Promise<InvoiceEvent> {
    return this.financeService.deleteInvoiceEvent(invoiceId, eventId);
  }

  @Get('expenses')
  listExpenses(): Promise<Expense[]> {
    return this.financeService.listExpenses();
  }

  @Get('expenses/:id')
  getExpense(@Param('id') id: string): Promise<Expense | null> {
    return this.financeService.getExpense(id);
  }

  @Post('expenses')
  createExpense(@Body() data: Prisma.ExpenseCreateInput): Promise<Expense> {
    return this.financeService.createExpense(data);
  }

  @Put('expenses/:id')
  updateExpense(
    @Param('id') id: string,
    @Body() data: Prisma.ExpenseUpdateInput,
  ): Promise<Expense> {
    return this.financeService.updateExpense(id, data);
  }

  @Delete('expenses/:id')
  deleteExpense(@Param('id') id: string): Promise<Expense> {
    return this.financeService.deleteExpense(id);
  }
}

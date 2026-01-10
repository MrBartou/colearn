import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import {
  ExpenseDto,
  InvoiceDto,
  InvoiceEventDto,
  InvoiceLineDto,
} from '@colearn/shared';
import { FinanceService } from './finance.service';
import { ApiResponse, createResponse } from '../common/response';
import {
  CreateExpenseRequestDto,
  CreateInvoiceEventRequestDto,
  CreateInvoiceLineRequestDto,
  CreateInvoiceRequestDto,
  UpdateExpenseRequestDto,
  UpdateInvoiceLineRequestDto,
  UpdateInvoiceRequestDto,
} from '../dtos/finance.dto';
import { PaginationQueryDto } from '../dtos/pagination.dto';

@Controller('finance')
export class FinanceController {
  constructor(private readonly financeService: FinanceService) {}

  @Get('invoices')
  async listInvoices(
    @Query() pagination: PaginationQueryDto,
  ): Promise<ApiResponse<InvoiceDto[]>> {
    const { items, pagination: paginationMeta } =
      await this.financeService.listInvoices(pagination);
    return createResponse(items, { pagination: paginationMeta });
  }

  @Get('invoices/:id')
  getInvoice(@Param('id') id: string): Promise<InvoiceDto | null> {
    return this.financeService.getInvoice(id);
  }

  @Post('invoices')
  createInvoice(@Body() data: CreateInvoiceRequestDto): Promise<InvoiceDto> {
    return this.financeService.createInvoice(data);
  }

  @Put('invoices/:id')
  updateInvoice(
    @Param('id') id: string,
    @Body() data: UpdateInvoiceRequestDto,
  ): Promise<InvoiceDto> {
    return this.financeService.updateInvoice(id, data);
  }

  @Delete('invoices/:id')
  deleteInvoice(@Param('id') id: string): Promise<InvoiceDto> {
    return this.financeService.deleteInvoice(id);
  }

  @Get('invoice-lines')
  async listInvoiceLines(
    @Query() pagination: PaginationQueryDto,
  ): Promise<ApiResponse<InvoiceLineDto[]>> {
    const { items, pagination: paginationMeta } =
      await this.financeService.listInvoiceLines(pagination);
    return createResponse(items, { pagination: paginationMeta });
  }

  @Get('invoice-lines/:id')
  getInvoiceLine(@Param('id') id: string): Promise<InvoiceLineDto | null> {
    return this.financeService.getInvoiceLine(id);
  }

  @Post('invoice-lines')
  createInvoiceLine(
    @Body() data: CreateInvoiceLineRequestDto,
  ): Promise<InvoiceLineDto> {
    return this.financeService.createInvoiceLine(data);
  }

  @Put('invoice-lines/:id')
  updateInvoiceLine(
    @Param('id') id: string,
    @Body() data: UpdateInvoiceLineRequestDto,
  ): Promise<InvoiceLineDto> {
    return this.financeService.updateInvoiceLine(id, data);
  }

  @Delete('invoice-lines/:id')
  deleteInvoiceLine(@Param('id') id: string): Promise<InvoiceLineDto> {
    return this.financeService.deleteInvoiceLine(id);
  }

  @Get('invoice-events')
  async listInvoiceEvents(
    @Query() pagination: PaginationQueryDto,
  ): Promise<ApiResponse<InvoiceEventDto[]>> {
    const { items, pagination: paginationMeta } =
      await this.financeService.listInvoiceEvents(pagination);
    return createResponse(items, { pagination: paginationMeta });
  }

  @Get('invoice-events/:invoiceId/:eventId')
  getInvoiceEvent(
    @Param('invoiceId') invoiceId: string,
    @Param('eventId') eventId: string,
  ): Promise<InvoiceEventDto | null> {
    return this.financeService.getInvoiceEvent(invoiceId, eventId);
  }

  @Post('invoice-events')
  createInvoiceEvent(
    @Body() data: CreateInvoiceEventRequestDto,
  ): Promise<InvoiceEventDto> {
    return this.financeService.createInvoiceEvent(data);
  }

  @Put('invoice-events/:invoiceId/:eventId')
  updateInvoiceEvent(
    @Param('invoiceId') invoiceId: string,
    @Param('eventId') eventId: string,
  ): Promise<InvoiceEventDto> {
    return this.financeService.updateInvoiceEvent(invoiceId, eventId);
  }

  @Delete('invoice-events/:invoiceId/:eventId')
  deleteInvoiceEvent(
    @Param('invoiceId') invoiceId: string,
    @Param('eventId') eventId: string,
  ): Promise<InvoiceEventDto> {
    return this.financeService.deleteInvoiceEvent(invoiceId, eventId);
  }

  @Get('expenses')
  async listExpenses(
    @Query() pagination: PaginationQueryDto,
  ): Promise<ApiResponse<ExpenseDto[]>> {
    const { items, pagination: paginationMeta } =
      await this.financeService.listExpenses(pagination);
    return createResponse(items, { pagination: paginationMeta });
  }

  @Get('expenses/:id')
  getExpense(@Param('id') id: string): Promise<ExpenseDto | null> {
    return this.financeService.getExpense(id);
  }

  @Post('expenses')
  createExpense(@Body() data: CreateExpenseRequestDto): Promise<ExpenseDto> {
    return this.financeService.createExpense(data);
  }

  @Put('expenses/:id')
  updateExpense(
    @Param('id') id: string,
    @Body() data: UpdateExpenseRequestDto,
  ): Promise<ExpenseDto> {
    return this.financeService.updateExpense(id, data);
  }

  @Delete('expenses/:id')
  deleteExpense(@Param('id') id: string): Promise<ExpenseDto> {
    return this.financeService.deleteExpense(id);
  }
}

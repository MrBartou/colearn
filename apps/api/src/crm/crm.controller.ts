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
  ClientDto,
  ClientNoteDto,
  ContactDto,
  ReminderDto,
} from '@colearn/shared';
import { CrmService } from './crm.service';
import { ApiResponse, createResponse } from '../common/response';
import {
  CreateClientNoteRequestDto,
  CreateClientRequestDto,
  CreateContactRequestDto,
  CreateReminderRequestDto,
  UpdateClientNoteRequestDto,
  UpdateClientRequestDto,
  UpdateContactRequestDto,
  UpdateReminderRequestDto,
} from '../dtos/crm.dto';
import { PaginationQueryDto } from '../dtos/pagination.dto';

@Controller('crm')
export class CrmController {
  constructor(private readonly crmService: CrmService) {}

  @Get('clients')
  async listClients(
    @Query() pagination: PaginationQueryDto,
  ): Promise<ApiResponse<ClientDto[]>> {
    const { items, pagination: paginationMeta } =
      await this.crmService.listClients(pagination);
    return createResponse(items, { pagination: paginationMeta });
  }

  @Get('clients/:id')
  getClient(@Param('id') id: string): Promise<ClientDto | null> {
    return this.crmService.getClient(id);
  }

  @Post('clients')
  createClient(@Body() data: CreateClientRequestDto): Promise<ClientDto> {
    return this.crmService.createClient(data);
  }

  @Put('clients/:id')
  updateClient(
    @Param('id') id: string,
    @Body() data: UpdateClientRequestDto,
  ): Promise<ClientDto> {
    return this.crmService.updateClient(id, data);
  }

  @Delete('clients/:id')
  deleteClient(@Param('id') id: string): Promise<ClientDto> {
    return this.crmService.deleteClient(id);
  }

  @Get('contacts')
  async listContacts(
    @Query() pagination: PaginationQueryDto,
  ): Promise<ApiResponse<ContactDto[]>> {
    const { items, pagination: paginationMeta } =
      await this.crmService.listContacts(pagination);
    return createResponse(items, { pagination: paginationMeta });
  }

  @Get('contacts/:id')
  getContact(@Param('id') id: string): Promise<ContactDto | null> {
    return this.crmService.getContact(id);
  }

  @Post('contacts')
  createContact(@Body() data: CreateContactRequestDto): Promise<ContactDto> {
    return this.crmService.createContact(data);
  }

  @Put('contacts/:id')
  updateContact(
    @Param('id') id: string,
    @Body() data: UpdateContactRequestDto,
  ): Promise<ContactDto> {
    return this.crmService.updateContact(id, data);
  }

  @Delete('contacts/:id')
  deleteContact(@Param('id') id: string): Promise<ContactDto> {
    return this.crmService.deleteContact(id);
  }

  @Get('client-notes')
  async listClientNotes(
    @Query() pagination: PaginationQueryDto,
  ): Promise<ApiResponse<ClientNoteDto[]>> {
    const { items, pagination: paginationMeta } =
      await this.crmService.listClientNotes(pagination);
    return createResponse(items, { pagination: paginationMeta });
  }

  @Get('client-notes/:id')
  getClientNote(@Param('id') id: string): Promise<ClientNoteDto | null> {
    return this.crmService.getClientNote(id);
  }

  @Post('client-notes')
  createClientNote(
    @Body() data: CreateClientNoteRequestDto,
  ): Promise<ClientNoteDto> {
    return this.crmService.createClientNote(data);
  }

  @Put('client-notes/:id')
  updateClientNote(
    @Param('id') id: string,
    @Body() data: UpdateClientNoteRequestDto,
  ): Promise<ClientNoteDto> {
    return this.crmService.updateClientNote(id, data);
  }

  @Delete('client-notes/:id')
  deleteClientNote(@Param('id') id: string): Promise<ClientNoteDto> {
    return this.crmService.deleteClientNote(id);
  }

  @Get('reminders')
  async listReminders(
    @Query() pagination: PaginationQueryDto,
  ): Promise<ApiResponse<ReminderDto[]>> {
    const { items, pagination: paginationMeta } =
      await this.crmService.listReminders(pagination);
    return createResponse(items, { pagination: paginationMeta });
  }

  @Get('reminders/:id')
  getReminder(@Param('id') id: string): Promise<ReminderDto | null> {
    return this.crmService.getReminder(id);
  }

  @Post('reminders')
  createReminder(@Body() data: CreateReminderRequestDto): Promise<ReminderDto> {
    return this.crmService.createReminder(data);
  }

  @Put('reminders/:id')
  updateReminder(
    @Param('id') id: string,
    @Body() data: UpdateReminderRequestDto,
  ): Promise<ReminderDto> {
    return this.crmService.updateReminder(id, data);
  }

  @Delete('reminders/:id')
  deleteReminder(@Param('id') id: string): Promise<ReminderDto> {
    return this.crmService.deleteReminder(id);
  }
}

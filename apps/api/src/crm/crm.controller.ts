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
  ClientDto,
  ClientNoteDto,
  ContactDto,
  ReminderDto,
} from '@colearn/shared';
import { CrmService } from './crm.service';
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

@Controller('crm')
export class CrmController {
  constructor(private readonly crmService: CrmService) {}

  @Get('clients')
  listClients(): Promise<ClientDto[]> {
    return this.crmService.listClients();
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
  listContacts(): Promise<ContactDto[]> {
    return this.crmService.listContacts();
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
  listClientNotes(): Promise<ClientNoteDto[]> {
    return this.crmService.listClientNotes();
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
  listReminders(): Promise<ReminderDto[]> {
    return this.crmService.listReminders();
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

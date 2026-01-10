import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { Client, ClientNote, Contact, Prisma, Reminder } from '@prisma/client';
import { CrmService } from './crm.service';

@Controller('crm')
export class CrmController {
  constructor(private readonly crmService: CrmService) {}

  @Get('clients')
  listClients(): Promise<Client[]> {
    return this.crmService.listClients();
  }

  @Get('clients/:id')
  getClient(@Param('id') id: string): Promise<Client | null> {
    return this.crmService.getClient(id);
  }

  @Post('clients')
  createClient(@Body() data: Prisma.ClientCreateInput): Promise<Client> {
    return this.crmService.createClient(data);
  }

  @Put('clients/:id')
  updateClient(
    @Param('id') id: string,
    @Body() data: Prisma.ClientUpdateInput,
  ): Promise<Client> {
    return this.crmService.updateClient(id, data);
  }

  @Delete('clients/:id')
  deleteClient(@Param('id') id: string): Promise<Client> {
    return this.crmService.deleteClient(id);
  }

  @Get('contacts')
  listContacts(): Promise<Contact[]> {
    return this.crmService.listContacts();
  }

  @Get('contacts/:id')
  getContact(@Param('id') id: string): Promise<Contact | null> {
    return this.crmService.getContact(id);
  }

  @Post('contacts')
  createContact(@Body() data: Prisma.ContactCreateInput): Promise<Contact> {
    return this.crmService.createContact(data);
  }

  @Put('contacts/:id')
  updateContact(
    @Param('id') id: string,
    @Body() data: Prisma.ContactUpdateInput,
  ): Promise<Contact> {
    return this.crmService.updateContact(id, data);
  }

  @Delete('contacts/:id')
  deleteContact(@Param('id') id: string): Promise<Contact> {
    return this.crmService.deleteContact(id);
  }

  @Get('client-notes')
  listClientNotes(): Promise<ClientNote[]> {
    return this.crmService.listClientNotes();
  }

  @Get('client-notes/:id')
  getClientNote(@Param('id') id: string): Promise<ClientNote | null> {
    return this.crmService.getClientNote(id);
  }

  @Post('client-notes')
  createClientNote(
    @Body() data: Prisma.ClientNoteCreateInput,
  ): Promise<ClientNote> {
    return this.crmService.createClientNote(data);
  }

  @Put('client-notes/:id')
  updateClientNote(
    @Param('id') id: string,
    @Body() data: Prisma.ClientNoteUpdateInput,
  ): Promise<ClientNote> {
    return this.crmService.updateClientNote(id, data);
  }

  @Delete('client-notes/:id')
  deleteClientNote(@Param('id') id: string): Promise<ClientNote> {
    return this.crmService.deleteClientNote(id);
  }

  @Get('reminders')
  listReminders(): Promise<Reminder[]> {
    return this.crmService.listReminders();
  }

  @Get('reminders/:id')
  getReminder(@Param('id') id: string): Promise<Reminder | null> {
    return this.crmService.getReminder(id);
  }

  @Post('reminders')
  createReminder(@Body() data: Prisma.ReminderCreateInput): Promise<Reminder> {
    return this.crmService.createReminder(data);
  }

  @Put('reminders/:id')
  updateReminder(
    @Param('id') id: string,
    @Body() data: Prisma.ReminderUpdateInput,
  ): Promise<Reminder> {
    return this.crmService.updateReminder(id, data);
  }

  @Delete('reminders/:id')
  deleteReminder(@Param('id') id: string): Promise<Reminder> {
    return this.crmService.deleteReminder(id);
  }
}

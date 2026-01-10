import { Injectable } from '@nestjs/common';
import { Client, ClientNote, Contact, Prisma, Reminder } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CrmService {
  constructor(private readonly prisma: PrismaService) {}

  listClients(): Promise<Client[]> {
    return this.prisma.client.findMany();
  }

  getClient(id: string): Promise<Client | null> {
    return this.prisma.client.findUnique({ where: { id } });
  }

  createClient(data: Prisma.ClientCreateInput): Promise<Client> {
    return this.prisma.client.create({ data });
  }

  updateClient(id: string, data: Prisma.ClientUpdateInput): Promise<Client> {
    return this.prisma.client.update({ where: { id }, data });
  }

  deleteClient(id: string): Promise<Client> {
    return this.prisma.client.delete({ where: { id } });
  }

  listContacts(): Promise<Contact[]> {
    return this.prisma.contact.findMany();
  }

  getContact(id: string): Promise<Contact | null> {
    return this.prisma.contact.findUnique({ where: { id } });
  }

  createContact(data: Prisma.ContactCreateInput): Promise<Contact> {
    return this.prisma.contact.create({ data });
  }

  updateContact(id: string, data: Prisma.ContactUpdateInput): Promise<Contact> {
    return this.prisma.contact.update({ where: { id }, data });
  }

  deleteContact(id: string): Promise<Contact> {
    return this.prisma.contact.delete({ where: { id } });
  }

  listClientNotes(): Promise<ClientNote[]> {
    return this.prisma.clientNote.findMany();
  }

  getClientNote(id: string): Promise<ClientNote | null> {
    return this.prisma.clientNote.findUnique({ where: { id } });
  }

  createClientNote(data: Prisma.ClientNoteCreateInput): Promise<ClientNote> {
    return this.prisma.clientNote.create({ data });
  }

  updateClientNote(
    id: string,
    data: Prisma.ClientNoteUpdateInput,
  ): Promise<ClientNote> {
    return this.prisma.clientNote.update({ where: { id }, data });
  }

  deleteClientNote(id: string): Promise<ClientNote> {
    return this.prisma.clientNote.delete({ where: { id } });
  }

  listReminders(): Promise<Reminder[]> {
    return this.prisma.reminder.findMany();
  }

  getReminder(id: string): Promise<Reminder | null> {
    return this.prisma.reminder.findUnique({ where: { id } });
  }

  createReminder(data: Prisma.ReminderCreateInput): Promise<Reminder> {
    return this.prisma.reminder.create({ data });
  }

  updateReminder(
    id: string,
    data: Prisma.ReminderUpdateInput,
  ): Promise<Reminder> {
    return this.prisma.reminder.update({ where: { id }, data });
  }

  deleteReminder(id: string): Promise<Reminder> {
    return this.prisma.reminder.delete({ where: { id } });
  }
}

import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import {
  ClientDto,
  ClientNoteDto,
  ContactDto,
  ReminderDto,
} from '@colearn/shared';
import { PrismaService } from '../prisma/prisma.service';
import {
  mapClient,
  mapClientNote,
  mapContact,
  mapReminder,
  toDateValue,
  toJsonInput,
} from '../mappers/shared-mappers';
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

@Injectable()
export class CrmService {
  constructor(private readonly prisma: PrismaService) {}

  listClients(): Promise<ClientDto[]> {
    return this.prisma.client.findMany().then((clients) => {
      return clients.map(mapClient);
    });
  }

  getClient(id: string): Promise<ClientDto | null> {
    return this.prisma.client
      .findUnique({ where: { id } })
      .then((client) => (client ? mapClient(client) : null));
  }

  createClient(data: CreateClientRequestDto): Promise<ClientDto> {
    const prismaData: Prisma.ClientCreateInput = {
      name: data.name,
      type: data.type,
      status: data.status,
      email: data.email,
      phone: data.phone,
      address: data.address,
      vatNumber: data.vatNumber,
      externalLinks: toJsonInput(data.externalLinks),
    };
    return this.prisma.client.create({ data: prismaData }).then(mapClient);
  }

  updateClient(id: string, data: UpdateClientRequestDto): Promise<ClientDto> {
    const prismaData: Prisma.ClientUpdateInput = {
      name: data.name,
      type: data.type,
      status: data.status,
      email: data.email,
      phone: data.phone,
      address: data.address,
      vatNumber: data.vatNumber,
      externalLinks: toJsonInput(data.externalLinks),
    };
    return this.prisma.client
      .update({ where: { id }, data: prismaData })
      .then(mapClient);
  }

  deleteClient(id: string): Promise<ClientDto> {
    return this.prisma.client.delete({ where: { id } }).then(mapClient);
  }

  listContacts(): Promise<ContactDto[]> {
    return this.prisma.contact.findMany().then((contacts) => {
      return contacts.map(mapContact);
    });
  }

  getContact(id: string): Promise<ContactDto | null> {
    return this.prisma.contact
      .findUnique({ where: { id } })
      .then((contact) => (contact ? mapContact(contact) : null));
  }

  createContact(data: CreateContactRequestDto): Promise<ContactDto> {
    const prismaData: Prisma.ContactCreateInput = {
      name: data.name,
      role: data.role,
      email: data.email,
      phone: data.phone,
      client: { connect: { id: data.clientId } },
    };
    return this.prisma.contact.create({ data: prismaData }).then(mapContact);
  }

  updateContact(
    id: string,
    data: UpdateContactRequestDto,
  ): Promise<ContactDto> {
    const prismaData: Prisma.ContactUpdateInput = {
      name: data.name,
      role: data.role,
      email: data.email,
      phone: data.phone,
      ...(data.clientId ? { client: { connect: { id: data.clientId } } } : {}),
    };
    return this.prisma.contact
      .update({ where: { id }, data: prismaData })
      .then(mapContact);
  }

  deleteContact(id: string): Promise<ContactDto> {
    return this.prisma.contact.delete({ where: { id } }).then(mapContact);
  }

  listClientNotes(): Promise<ClientNoteDto[]> {
    return this.prisma.clientNote.findMany().then((notes) => {
      return notes.map(mapClientNote);
    });
  }

  getClientNote(id: string): Promise<ClientNoteDto | null> {
    return this.prisma.clientNote
      .findUnique({ where: { id } })
      .then((note) => (note ? mapClientNote(note) : null));
  }

  createClientNote(data: CreateClientNoteRequestDto): Promise<ClientNoteDto> {
    const prismaData: Prisma.ClientNoteCreateInput = {
      client: { connect: { id: data.clientId } },
      content: data.content,
    };
    return this.prisma.clientNote
      .create({ data: prismaData })
      .then(mapClientNote);
  }

  updateClientNote(
    id: string,
    data: UpdateClientNoteRequestDto,
  ): Promise<ClientNoteDto> {
    const prismaData: Prisma.ClientNoteUpdateInput = {
      content: data.content,
    };
    return this.prisma.clientNote
      .update({ where: { id }, data: prismaData })
      .then(mapClientNote);
  }

  deleteClientNote(id: string): Promise<ClientNoteDto> {
    return this.prisma.clientNote.delete({ where: { id } }).then(mapClientNote);
  }

  listReminders(): Promise<ReminderDto[]> {
    return this.prisma.reminder
      .findMany()
      .then((reminders) => reminders.map(mapReminder));
  }

  getReminder(id: string): Promise<ReminderDto | null> {
    return this.prisma.reminder
      .findUnique({ where: { id } })
      .then((reminder) => (reminder ? mapReminder(reminder) : null));
  }

  createReminder(data: CreateReminderRequestDto): Promise<ReminderDto> {
    const prismaData: Prisma.ReminderCreateInput = {
      ...(data.clientId ? { client: { connect: { id: data.clientId } } } : {}),
      title: data.title,
      dueAt: new Date(data.dueAt),
      isDone: data.isDone,
      ...(data.projectId
        ? { project: { connect: { id: data.projectId } } }
        : {}),
      ...(data.invoiceId
        ? { invoice: { connect: { id: data.invoiceId } } }
        : {}),
    };
    return this.prisma.reminder.create({ data: prismaData }).then(mapReminder);
  }

  updateReminder(
    id: string,
    data: UpdateReminderRequestDto,
  ): Promise<ReminderDto> {
    const prismaData: Prisma.ReminderUpdateInput = {
      title: data.title,
      dueAt: toDateValue(data.dueAt),
      isDone: data.isDone,
      ...(data.clientId === null
        ? { client: { disconnect: true } }
        : data.clientId
          ? { client: { connect: { id: data.clientId } } }
          : {}),
      ...(data.projectId === null
        ? { project: { disconnect: true } }
        : data.projectId
          ? { project: { connect: { id: data.projectId } } }
          : {}),
      ...(data.invoiceId === null
        ? { invoice: { disconnect: true } }
        : data.invoiceId
          ? { invoice: { connect: { id: data.invoiceId } } }
          : {}),
    };
    return this.prisma.reminder
      .update({ where: { id }, data: prismaData })
      .then(mapReminder);
  }

  deleteReminder(id: string): Promise<ReminderDto> {
    return this.prisma.reminder.delete({ where: { id } }).then(mapReminder);
  }
}

import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { CredentialDto, ProjectDto, TaskDto } from '@colearn/shared';
import { PrismaService } from '../prisma/prisma.service';
import {
  mapCredential,
  mapProject,
  mapTask,
  toJsonInput,
  toNullableDateValue,
} from '../mappers/shared-mappers';
import {
  buildPaginationMeta,
  normalizePagination,
  PaginatedResult,
} from '../common/pagination';
import {
  CreateCredentialRequestDto,
  CreateProjectRequestDto,
  CreateTaskRequestDto,
  UpdateCredentialRequestDto,
  UpdateProjectRequestDto,
  UpdateTaskRequestDto,
} from '../dtos/projects.dto';
import { PaginationQueryDto } from '../dtos/pagination.dto';

@Injectable()
export class ProjectsService {
  constructor(private readonly prisma: PrismaService) {}

  async listProjects(
    pagination: PaginationQueryDto,
  ): Promise<PaginatedResult<ProjectDto>> {
    const params = normalizePagination(pagination);
    const [projects, total] = await this.prisma.$transaction([
      this.prisma.project.findMany({ skip: params.skip, take: params.take }),
      this.prisma.project.count(),
    ]);

    return {
      items: projects.map(mapProject),
      pagination: buildPaginationMeta(params, total),
    };
  }

  getProject(id: string): Promise<ProjectDto | null> {
    return this.prisma.project
      .findUnique({ where: { id } })
      .then((project) => (project ? mapProject(project) : null));
  }

  createProject(data: CreateProjectRequestDto): Promise<ProjectDto> {
    const prismaData: Prisma.ProjectCreateInput = {
      name: data.name,
      description: data.description,
      status: data.status,
      client: {
        connect: { id: data.clientId },
      },
    };
    return this.prisma.project.create({ data: prismaData }).then(mapProject);
  }

  updateProject(
    id: string,
    data: UpdateProjectRequestDto,
  ): Promise<ProjectDto> {
    const prismaData: Prisma.ProjectUpdateInput = {
      name: data.name,
      description: data.description,
      status: data.status,
      ...(data.clientId
        ? {
            client: { connect: { id: data.clientId } },
          }
        : {}),
    };
    return this.prisma.project
      .update({ where: { id }, data: prismaData })
      .then(mapProject);
  }

  deleteProject(id: string): Promise<ProjectDto> {
    return this.prisma.project.delete({ where: { id } }).then(mapProject);
  }

  async listTasks(
    pagination: PaginationQueryDto,
  ): Promise<PaginatedResult<TaskDto>> {
    const params = normalizePagination(pagination);
    const [tasks, total] = await this.prisma.$transaction([
      this.prisma.task.findMany({ skip: params.skip, take: params.take }),
      this.prisma.task.count(),
    ]);

    return {
      items: tasks.map(mapTask),
      pagination: buildPaginationMeta(params, total),
    };
  }

  getTask(id: string): Promise<TaskDto | null> {
    return this.prisma.task
      .findUnique({ where: { id } })
      .then((task) => (task ? mapTask(task) : null));
  }

  createTask(data: CreateTaskRequestDto): Promise<TaskDto> {
    const prismaData: Prisma.TaskCreateInput = {
      title: data.title,
      description: data.description,
      status: data.status,
      priority: data.priority,
      dueDate: toNullableDateValue(data.dueDate),
      project: {
        connect: { id: data.projectId },
      },
    };
    return this.prisma.task.create({ data: prismaData }).then(mapTask);
  }

  updateTask(id: string, data: UpdateTaskRequestDto): Promise<TaskDto> {
    const prismaData: Prisma.TaskUpdateInput = {
      title: data.title,
      description: data.description,
      status: data.status,
      priority: data.priority,
      dueDate: toNullableDateValue(data.dueDate),
      ...(data.projectId
        ? {
            project: { connect: { id: data.projectId } },
          }
        : {}),
    };
    return this.prisma.task
      .update({ where: { id }, data: prismaData })
      .then(mapTask);
  }

  deleteTask(id: string): Promise<TaskDto> {
    return this.prisma.task.delete({ where: { id } }).then(mapTask);
  }

  async listCredentials(
    pagination: PaginationQueryDto,
  ): Promise<PaginatedResult<CredentialDto>> {
    const params = normalizePagination(pagination);
    const [credentials, total] = await this.prisma.$transaction([
      this.prisma.credential.findMany({ skip: params.skip, take: params.take }),
      this.prisma.credential.count(),
    ]);

    return {
      items: credentials.map(mapCredential),
      pagination: buildPaginationMeta(params, total),
    };
  }

  getCredential(id: string): Promise<CredentialDto | null> {
    return this.prisma.credential
      .findUnique({ where: { id } })
      .then((credential) => (credential ? mapCredential(credential) : null));
  }

  createCredential(data: CreateCredentialRequestDto): Promise<CredentialDto> {
    const prismaData: Prisma.CredentialCreateInput = {
      name: data.name,
      type: data.type,
      login: data.login,
      encryptedValue: data.encryptedValue,
      encryptionMeta: toJsonInput(data.encryptionMeta),
      project: {
        connect: { id: data.projectId },
      },
    };
    return this.prisma.credential
      .create({ data: prismaData })
      .then(mapCredential);
  }

  updateCredential(
    id: string,
    data: UpdateCredentialRequestDto,
  ): Promise<CredentialDto> {
    const prismaData: Prisma.CredentialUpdateInput = {
      name: data.name,
      type: data.type,
      login: data.login,
      encryptedValue: data.encryptedValue,
      encryptionMeta: toJsonInput(data.encryptionMeta),
      ...(data.projectId
        ? {
            project: { connect: { id: data.projectId } },
          }
        : {}),
    };
    return this.prisma.credential
      .update({ where: { id }, data: prismaData })
      .then(mapCredential);
  }

  deleteCredential(id: string): Promise<CredentialDto> {
    return this.prisma.credential.delete({ where: { id } }).then(mapCredential);
  }
}

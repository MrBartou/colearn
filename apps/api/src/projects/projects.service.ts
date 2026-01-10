import { Injectable } from '@nestjs/common';
import { Credential, Prisma, Project, Task } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ProjectsService {
  constructor(private readonly prisma: PrismaService) {}

  listProjects(): Promise<Project[]> {
    return this.prisma.project.findMany();
  }

  getProject(id: string): Promise<Project | null> {
    return this.prisma.project.findUnique({ where: { id } });
  }

  createProject(data: Prisma.ProjectCreateInput): Promise<Project> {
    return this.prisma.project.create({ data });
  }

  updateProject(id: string, data: Prisma.ProjectUpdateInput): Promise<Project> {
    return this.prisma.project.update({ where: { id }, data });
  }

  deleteProject(id: string): Promise<Project> {
    return this.prisma.project.delete({ where: { id } });
  }

  listTasks(): Promise<Task[]> {
    return this.prisma.task.findMany();
  }

  getTask(id: string): Promise<Task | null> {
    return this.prisma.task.findUnique({ where: { id } });
  }

  createTask(data: Prisma.TaskCreateInput): Promise<Task> {
    return this.prisma.task.create({ data });
  }

  updateTask(id: string, data: Prisma.TaskUpdateInput): Promise<Task> {
    return this.prisma.task.update({ where: { id }, data });
  }

  deleteTask(id: string): Promise<Task> {
    return this.prisma.task.delete({ where: { id } });
  }

  listCredentials(): Promise<Credential[]> {
    return this.prisma.credential.findMany();
  }

  getCredential(id: string): Promise<Credential | null> {
    return this.prisma.credential.findUnique({ where: { id } });
  }

  createCredential(data: Prisma.CredentialCreateInput): Promise<Credential> {
    return this.prisma.credential.create({ data });
  }

  updateCredential(
    id: string,
    data: Prisma.CredentialUpdateInput,
  ): Promise<Credential> {
    return this.prisma.credential.update({ where: { id }, data });
  }

  deleteCredential(id: string): Promise<Credential> {
    return this.prisma.credential.delete({ where: { id } });
  }
}

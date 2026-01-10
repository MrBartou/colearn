import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { Credential, Prisma, Project, Task } from '@prisma/client';
import { ProjectsService } from './projects.service';

@Controller('projects')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Get('projects')
  listProjects(): Promise<Project[]> {
    return this.projectsService.listProjects();
  }

  @Get('projects/:id')
  getProject(@Param('id') id: string): Promise<Project | null> {
    return this.projectsService.getProject(id);
  }

  @Post('projects')
  createProject(@Body() data: Prisma.ProjectCreateInput): Promise<Project> {
    return this.projectsService.createProject(data);
  }

  @Put('projects/:id')
  updateProject(
    @Param('id') id: string,
    @Body() data: Prisma.ProjectUpdateInput,
  ): Promise<Project> {
    return this.projectsService.updateProject(id, data);
  }

  @Delete('projects/:id')
  deleteProject(@Param('id') id: string): Promise<Project> {
    return this.projectsService.deleteProject(id);
  }

  @Get('tasks')
  listTasks(): Promise<Task[]> {
    return this.projectsService.listTasks();
  }

  @Get('tasks/:id')
  getTask(@Param('id') id: string): Promise<Task | null> {
    return this.projectsService.getTask(id);
  }

  @Post('tasks')
  createTask(@Body() data: Prisma.TaskCreateInput): Promise<Task> {
    return this.projectsService.createTask(data);
  }

  @Put('tasks/:id')
  updateTask(
    @Param('id') id: string,
    @Body() data: Prisma.TaskUpdateInput,
  ): Promise<Task> {
    return this.projectsService.updateTask(id, data);
  }

  @Delete('tasks/:id')
  deleteTask(@Param('id') id: string): Promise<Task> {
    return this.projectsService.deleteTask(id);
  }

  @Get('credentials')
  listCredentials(): Promise<Credential[]> {
    return this.projectsService.listCredentials();
  }

  @Get('credentials/:id')
  getCredential(@Param('id') id: string): Promise<Credential | null> {
    return this.projectsService.getCredential(id);
  }

  @Post('credentials')
  createCredential(
    @Body() data: Prisma.CredentialCreateInput,
  ): Promise<Credential> {
    return this.projectsService.createCredential(data);
  }

  @Put('credentials/:id')
  updateCredential(
    @Param('id') id: string,
    @Body() data: Prisma.CredentialUpdateInput,
  ): Promise<Credential> {
    return this.projectsService.updateCredential(id, data);
  }

  @Delete('credentials/:id')
  deleteCredential(@Param('id') id: string): Promise<Credential> {
    return this.projectsService.deleteCredential(id);
  }
}

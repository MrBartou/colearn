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
import { CredentialDto, ProjectDto, TaskDto } from '@colearn/shared';
import { ProjectsService } from './projects.service';
import { ApiResponse, createResponse } from '../common/response';
import {
  CreateCredentialRequestDto,
  CreateProjectRequestDto,
  CreateTaskRequestDto,
  UpdateCredentialRequestDto,
  UpdateProjectRequestDto,
  UpdateTaskRequestDto,
} from '../dtos/projects.dto';
import { PaginationQueryDto } from '../dtos/pagination.dto';

@Controller('projects')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Get('projects')
  async listProjects(
    @Query() pagination: PaginationQueryDto,
  ): Promise<ApiResponse<ProjectDto[]>> {
    const { items, pagination: paginationMeta } =
      await this.projectsService.listProjects(pagination);
    return createResponse(items, { pagination: paginationMeta });
  }

  @Get('projects/:id')
  getProject(@Param('id') id: string): Promise<ProjectDto | null> {
    return this.projectsService.getProject(id);
  }

  @Post('projects')
  createProject(@Body() data: CreateProjectRequestDto): Promise<ProjectDto> {
    return this.projectsService.createProject(data);
  }

  @Put('projects/:id')
  updateProject(
    @Param('id') id: string,
    @Body() data: UpdateProjectRequestDto,
  ): Promise<ProjectDto> {
    return this.projectsService.updateProject(id, data);
  }

  @Delete('projects/:id')
  deleteProject(@Param('id') id: string): Promise<ProjectDto> {
    return this.projectsService.deleteProject(id);
  }

  @Get('tasks')
  async listTasks(
    @Query() pagination: PaginationQueryDto,
  ): Promise<ApiResponse<TaskDto[]>> {
    const { items, pagination: paginationMeta } =
      await this.projectsService.listTasks(pagination);
    return createResponse(items, { pagination: paginationMeta });
  }

  @Get('tasks/:id')
  getTask(@Param('id') id: string): Promise<TaskDto | null> {
    return this.projectsService.getTask(id);
  }

  @Post('tasks')
  createTask(@Body() data: CreateTaskRequestDto): Promise<TaskDto> {
    return this.projectsService.createTask(data);
  }

  @Put('tasks/:id')
  updateTask(
    @Param('id') id: string,
    @Body() data: UpdateTaskRequestDto,
  ): Promise<TaskDto> {
    return this.projectsService.updateTask(id, data);
  }

  @Delete('tasks/:id')
  deleteTask(@Param('id') id: string): Promise<TaskDto> {
    return this.projectsService.deleteTask(id);
  }

  @Get('credentials')
  async listCredentials(
    @Query() pagination: PaginationQueryDto,
  ): Promise<ApiResponse<CredentialDto[]>> {
    const { items, pagination: paginationMeta } =
      await this.projectsService.listCredentials(pagination);
    return createResponse(items, { pagination: paginationMeta });
  }

  @Get('credentials/:id')
  getCredential(@Param('id') id: string): Promise<CredentialDto | null> {
    return this.projectsService.getCredential(id);
  }

  @Post('credentials')
  createCredential(
    @Body() data: CreateCredentialRequestDto,
  ): Promise<CredentialDto> {
    return this.projectsService.createCredential(data);
  }

  @Put('credentials/:id')
  updateCredential(
    @Param('id') id: string,
    @Body() data: UpdateCredentialRequestDto,
  ): Promise<CredentialDto> {
    return this.projectsService.updateCredential(id, data);
  }

  @Delete('credentials/:id')
  deleteCredential(@Param('id') id: string): Promise<CredentialDto> {
    return this.projectsService.deleteCredential(id);
  }
}

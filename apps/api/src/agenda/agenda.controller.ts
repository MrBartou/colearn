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
  CourseEventMetaDto,
  CourseMaterialDto,
  EventDto,
} from '@colearn/shared';
import { AgendaService } from './agenda.service';
import { ApiResponse, createResponse } from '../common/response';
import {
  CreateCourseEventMetaRequestDto,
  CreateCourseMaterialRequestDto,
  CreateEventRequestDto,
  UpdateCourseEventMetaRequestDto,
  UpdateCourseMaterialRequestDto,
  UpdateEventRequestDto,
} from '../dtos/agenda.dto';
import { PaginationQueryDto } from '../dtos/pagination.dto';

@Controller('agenda')
export class AgendaController {
  constructor(private readonly agendaService: AgendaService) {}

  @Get('events')
  async listEvents(
    @Query() pagination: PaginationQueryDto,
  ): Promise<ApiResponse<EventDto[]>> {
    const { items, pagination: paginationMeta } =
      await this.agendaService.listEvents(pagination);
    return createResponse(items, { pagination: paginationMeta });
  }

  @Get('events/:id')
  getEvent(@Param('id') id: string): Promise<EventDto | null> {
    return this.agendaService.getEvent(id);
  }

  @Post('events')
  createEvent(@Body() data: CreateEventRequestDto): Promise<EventDto> {
    return this.agendaService.createEvent(data);
  }

  @Put('events/:id')
  updateEvent(
    @Param('id') id: string,
    @Body() data: UpdateEventRequestDto,
  ): Promise<EventDto> {
    return this.agendaService.updateEvent(id, data);
  }

  @Delete('events/:id')
  deleteEvent(@Param('id') id: string): Promise<EventDto> {
    return this.agendaService.deleteEvent(id);
  }

  @Get('course-materials')
  async listCourseMaterials(
    @Query() pagination: PaginationQueryDto,
  ): Promise<ApiResponse<CourseMaterialDto[]>> {
    const { items, pagination: paginationMeta } =
      await this.agendaService.listCourseMaterials(pagination);
    return createResponse(items, { pagination: paginationMeta });
  }

  @Get('course-materials/:id')
  getCourseMaterial(
    @Param('id') id: string,
  ): Promise<CourseMaterialDto | null> {
    return this.agendaService.getCourseMaterial(id);
  }

  @Post('course-materials')
  createCourseMaterial(
    @Body() data: CreateCourseMaterialRequestDto,
  ): Promise<CourseMaterialDto> {
    return this.agendaService.createCourseMaterial(data);
  }

  @Put('course-materials/:id')
  updateCourseMaterial(
    @Param('id') id: string,
    @Body() data: UpdateCourseMaterialRequestDto,
  ): Promise<CourseMaterialDto> {
    return this.agendaService.updateCourseMaterial(id, data);
  }

  @Delete('course-materials/:id')
  deleteCourseMaterial(@Param('id') id: string): Promise<CourseMaterialDto> {
    return this.agendaService.deleteCourseMaterial(id);
  }

  @Get('course-event-metas')
  async listCourseEventMetas(
    @Query() pagination: PaginationQueryDto,
  ): Promise<ApiResponse<CourseEventMetaDto[]>> {
    const { items, pagination: paginationMeta } =
      await this.agendaService.listCourseEventMetas(pagination);
    return createResponse(items, { pagination: paginationMeta });
  }

  @Get('course-event-metas/:eventId')
  getCourseEventMeta(
    @Param('eventId') eventId: string,
  ): Promise<CourseEventMetaDto | null> {
    return this.agendaService.getCourseEventMeta(eventId);
  }

  @Post('course-event-metas')
  createCourseEventMeta(
    @Body() data: CreateCourseEventMetaRequestDto,
  ): Promise<CourseEventMetaDto> {
    return this.agendaService.createCourseEventMeta(data);
  }

  @Put('course-event-metas/:eventId')
  updateCourseEventMeta(
    @Param('eventId') eventId: string,
    @Body() data: UpdateCourseEventMetaRequestDto,
  ): Promise<CourseEventMetaDto> {
    return this.agendaService.updateCourseEventMeta(eventId, data);
  }

  @Delete('course-event-metas/:eventId')
  deleteCourseEventMeta(
    @Param('eventId') eventId: string,
  ): Promise<CourseEventMetaDto> {
    return this.agendaService.deleteCourseEventMeta(eventId);
  }
}

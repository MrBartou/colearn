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
  CourseEventMetaDto,
  CourseMaterialDto,
  EventDto,
} from '@colearn/shared';
import { AgendaService } from './agenda.service';
import {
  CreateCourseEventMetaRequestDto,
  CreateCourseMaterialRequestDto,
  CreateEventRequestDto,
  UpdateCourseEventMetaRequestDto,
  UpdateCourseMaterialRequestDto,
  UpdateEventRequestDto,
} from '../dtos/agenda.dto';

@Controller('agenda')
export class AgendaController {
  constructor(private readonly agendaService: AgendaService) {}

  @Get('events')
  listEvents(): Promise<EventDto[]> {
    return this.agendaService.listEvents();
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
  listCourseMaterials(): Promise<CourseMaterialDto[]> {
    return this.agendaService.listCourseMaterials();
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
  listCourseEventMetas(): Promise<CourseEventMetaDto[]> {
    return this.agendaService.listCourseEventMetas();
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

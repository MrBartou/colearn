import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { CourseEventMeta, CourseMaterial, Event, Prisma } from '@prisma/client';
import { AgendaService } from './agenda.service';

@Controller('agenda')
export class AgendaController {
  constructor(private readonly agendaService: AgendaService) {}

  @Get('events')
  listEvents(): Promise<Event[]> {
    return this.agendaService.listEvents();
  }

  @Get('events/:id')
  getEvent(@Param('id') id: string): Promise<Event | null> {
    return this.agendaService.getEvent(id);
  }

  @Post('events')
  createEvent(@Body() data: Prisma.EventCreateInput): Promise<Event> {
    return this.agendaService.createEvent(data);
  }

  @Put('events/:id')
  updateEvent(
    @Param('id') id: string,
    @Body() data: Prisma.EventUpdateInput,
  ): Promise<Event> {
    return this.agendaService.updateEvent(id, data);
  }

  @Delete('events/:id')
  deleteEvent(@Param('id') id: string): Promise<Event> {
    return this.agendaService.deleteEvent(id);
  }

  @Get('course-materials')
  listCourseMaterials(): Promise<CourseMaterial[]> {
    return this.agendaService.listCourseMaterials();
  }

  @Get('course-materials/:id')
  getCourseMaterial(@Param('id') id: string): Promise<CourseMaterial | null> {
    return this.agendaService.getCourseMaterial(id);
  }

  @Post('course-materials')
  createCourseMaterial(
    @Body() data: Prisma.CourseMaterialCreateInput,
  ): Promise<CourseMaterial> {
    return this.agendaService.createCourseMaterial(data);
  }

  @Put('course-materials/:id')
  updateCourseMaterial(
    @Param('id') id: string,
    @Body() data: Prisma.CourseMaterialUpdateInput,
  ): Promise<CourseMaterial> {
    return this.agendaService.updateCourseMaterial(id, data);
  }

  @Delete('course-materials/:id')
  deleteCourseMaterial(@Param('id') id: string): Promise<CourseMaterial> {
    return this.agendaService.deleteCourseMaterial(id);
  }

  @Get('course-event-metas')
  listCourseEventMetas(): Promise<CourseEventMeta[]> {
    return this.agendaService.listCourseEventMetas();
  }

  @Get('course-event-metas/:eventId')
  getCourseEventMeta(
    @Param('eventId') eventId: string,
  ): Promise<CourseEventMeta | null> {
    return this.agendaService.getCourseEventMeta(eventId);
  }

  @Post('course-event-metas')
  createCourseEventMeta(
    @Body() data: Prisma.CourseEventMetaCreateInput,
  ): Promise<CourseEventMeta> {
    return this.agendaService.createCourseEventMeta(data);
  }

  @Put('course-event-metas/:eventId')
  updateCourseEventMeta(
    @Param('eventId') eventId: string,
    @Body() data: Prisma.CourseEventMetaUpdateInput,
  ): Promise<CourseEventMeta> {
    return this.agendaService.updateCourseEventMeta(eventId, data);
  }

  @Delete('course-event-metas/:eventId')
  deleteCourseEventMeta(
    @Param('eventId') eventId: string,
  ): Promise<CourseEventMeta> {
    return this.agendaService.deleteCourseEventMeta(eventId);
  }
}

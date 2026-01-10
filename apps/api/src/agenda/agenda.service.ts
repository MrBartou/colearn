import { Injectable } from '@nestjs/common';
import { CourseEventMeta, CourseMaterial, Event, Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AgendaService {
  constructor(private readonly prisma: PrismaService) {}

  listEvents(): Promise<Event[]> {
    return this.prisma.event.findMany();
  }

  getEvent(id: string): Promise<Event | null> {
    return this.prisma.event.findUnique({ where: { id } });
  }

  createEvent(data: Prisma.EventCreateInput): Promise<Event> {
    return this.prisma.event.create({ data });
  }

  updateEvent(id: string, data: Prisma.EventUpdateInput): Promise<Event> {
    return this.prisma.event.update({ where: { id }, data });
  }

  deleteEvent(id: string): Promise<Event> {
    return this.prisma.event.delete({ where: { id } });
  }

  listCourseMaterials(): Promise<CourseMaterial[]> {
    return this.prisma.courseMaterial.findMany();
  }

  getCourseMaterial(id: string): Promise<CourseMaterial | null> {
    return this.prisma.courseMaterial.findUnique({ where: { id } });
  }

  createCourseMaterial(
    data: Prisma.CourseMaterialCreateInput,
  ): Promise<CourseMaterial> {
    return this.prisma.courseMaterial.create({ data });
  }

  updateCourseMaterial(
    id: string,
    data: Prisma.CourseMaterialUpdateInput,
  ): Promise<CourseMaterial> {
    return this.prisma.courseMaterial.update({ where: { id }, data });
  }

  deleteCourseMaterial(id: string): Promise<CourseMaterial> {
    return this.prisma.courseMaterial.delete({ where: { id } });
  }

  listCourseEventMetas(): Promise<CourseEventMeta[]> {
    return this.prisma.courseEventMeta.findMany();
  }

  getCourseEventMeta(eventId: string): Promise<CourseEventMeta | null> {
    return this.prisma.courseEventMeta.findUnique({ where: { eventId } });
  }

  createCourseEventMeta(
    data: Prisma.CourseEventMetaCreateInput,
  ): Promise<CourseEventMeta> {
    return this.prisma.courseEventMeta.create({ data });
  }

  updateCourseEventMeta(
    eventId: string,
    data: Prisma.CourseEventMetaUpdateInput,
  ): Promise<CourseEventMeta> {
    return this.prisma.courseEventMeta.update({ where: { eventId }, data });
  }

  deleteCourseEventMeta(eventId: string): Promise<CourseEventMeta> {
    return this.prisma.courseEventMeta.delete({ where: { eventId } });
  }
}

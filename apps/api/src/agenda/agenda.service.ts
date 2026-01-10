import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import {
  CourseEventMetaDto,
  CourseMaterialDto,
  EventDto,
} from '@colearn/shared';
import { PrismaService } from '../prisma/prisma.service';
import {
  mapCourseEventMeta,
  mapCourseMaterial,
  mapEvent,
  toDateValue,
  toJsonInput,
} from '../mappers/shared-mappers';
import {
  buildPaginationMeta,
  normalizePagination,
  PaginatedResult,
} from '../common/pagination';
import {
  CreateCourseEventMetaRequestDto,
  CreateCourseMaterialRequestDto,
  CreateEventRequestDto,
  UpdateCourseEventMetaRequestDto,
  UpdateCourseMaterialRequestDto,
  UpdateEventRequestDto,
} from '../dtos/agenda.dto';
import { PaginationQueryDto } from '../dtos/pagination.dto';

@Injectable()
export class AgendaService {
  constructor(private readonly prisma: PrismaService) {}

  async listEvents(
    pagination: PaginationQueryDto,
  ): Promise<PaginatedResult<EventDto>> {
    const params = normalizePagination(pagination);
    const [events, total] = await this.prisma.$transaction([
      this.prisma.event.findMany({ skip: params.skip, take: params.take }),
      this.prisma.event.count(),
    ]);

    return {
      items: events.map(mapEvent),
      pagination: buildPaginationMeta(params, total),
    };
  }

  getEvent(id: string): Promise<EventDto | null> {
    return this.prisma.event
      .findUnique({ where: { id } })
      .then((event) => (event ? mapEvent(event) : null));
  }

  createEvent(data: CreateEventRequestDto): Promise<EventDto> {
    const prismaData: Prisma.EventCreateInput = {
      title: data.title,
      start: new Date(data.start),
      end: new Date(data.end),
      type: data.type,
      source: data.source,
      externalId: data.externalId,
      externalUrl: data.externalUrl,
      ...(data.clientId ? { client: { connect: { id: data.clientId } } } : {}),
      ...(data.projectId
        ? { project: { connect: { id: data.projectId } } }
        : {}),
      ...(data.taskId ? { task: { connect: { id: data.taskId } } } : {}),
      ...(data.courseMaterialId
        ? { courseMaterial: { connect: { id: data.courseMaterialId } } }
        : {}),
    };
    return this.prisma.event.create({ data: prismaData }).then(mapEvent);
  }

  updateEvent(id: string, data: UpdateEventRequestDto): Promise<EventDto> {
    const prismaData: Prisma.EventUpdateInput = {
      title: data.title,
      start: toDateValue(data.start),
      end: toDateValue(data.end),
      type: data.type,
      source: data.source,
      externalId: data.externalId,
      externalUrl: data.externalUrl,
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
      ...(data.taskId === null
        ? { task: { disconnect: true } }
        : data.taskId
          ? { task: { connect: { id: data.taskId } } }
          : {}),
      ...(data.courseMaterialId === null
        ? { courseMaterial: { disconnect: true } }
        : data.courseMaterialId
          ? { courseMaterial: { connect: { id: data.courseMaterialId } } }
          : {}),
    };
    return this.prisma.event
      .update({ where: { id }, data: prismaData })
      .then(mapEvent);
  }

  deleteEvent(id: string): Promise<EventDto> {
    return this.prisma.event.delete({ where: { id } }).then(mapEvent);
  }

  async listCourseMaterials(
    pagination: PaginationQueryDto,
  ): Promise<PaginatedResult<CourseMaterialDto>> {
    const params = normalizePagination(pagination);
    const [materials, total] = await this.prisma.$transaction([
      this.prisma.courseMaterial.findMany({
        skip: params.skip,
        take: params.take,
      }),
      this.prisma.courseMaterial.count(),
    ]);

    return {
      items: materials.map(mapCourseMaterial),
      pagination: buildPaginationMeta(params, total),
    };
  }

  getCourseMaterial(id: string): Promise<CourseMaterialDto | null> {
    return this.prisma.courseMaterial
      .findUnique({ where: { id } })
      .then((material) => (material ? mapCourseMaterial(material) : null));
  }

  createCourseMaterial(
    data: CreateCourseMaterialRequestDto,
  ): Promise<CourseMaterialDto> {
    const prismaData: Prisma.CourseMaterialCreateInput = {
      name: data.name,
      slidesUrl: data.slidesUrl,
      repoUrl: data.repoUrl,
      exercises: toJsonInput(data.exercises),
    };
    return this.prisma.courseMaterial
      .create({ data: prismaData })
      .then(mapCourseMaterial);
  }

  updateCourseMaterial(
    id: string,
    data: UpdateCourseMaterialRequestDto,
  ): Promise<CourseMaterialDto> {
    const prismaData: Prisma.CourseMaterialUpdateInput = {
      name: data.name,
      slidesUrl: data.slidesUrl,
      repoUrl: data.repoUrl,
      exercises: toJsonInput(data.exercises),
    };
    return this.prisma.courseMaterial
      .update({ where: { id }, data: prismaData })
      .then(mapCourseMaterial);
  }

  deleteCourseMaterial(id: string): Promise<CourseMaterialDto> {
    return this.prisma.courseMaterial
      .delete({ where: { id } })
      .then(mapCourseMaterial);
  }

  async listCourseEventMetas(
    pagination: PaginationQueryDto,
  ): Promise<PaginatedResult<CourseEventMetaDto>> {
    const params = normalizePagination(pagination);
    const [metas, total] = await this.prisma.$transaction([
      this.prisma.courseEventMeta.findMany({
        skip: params.skip,
        take: params.take,
      }),
      this.prisma.courseEventMeta.count(),
    ]);

    return {
      items: metas.map(mapCourseEventMeta),
      pagination: buildPaginationMeta(params, total),
    };
  }

  getCourseEventMeta(eventId: string): Promise<CourseEventMetaDto | null> {
    return this.prisma.courseEventMeta
      .findUnique({ where: { eventId } })
      .then((meta) => (meta ? mapCourseEventMeta(meta) : null));
  }

  createCourseEventMeta(
    data: CreateCourseEventMetaRequestDto,
  ): Promise<CourseEventMetaDto> {
    const prismaData: Prisma.CourseEventMetaCreateInput = {
      event: { connect: { id: data.eventId } },
      isSigned: data.isSigned,
      materialsSent: data.materialsSent,
      isBilled: data.isBilled,
      room: data.room,
      className: data.className,
      visioLink: data.visioLink,
    };
    return this.prisma.courseEventMeta
      .create({ data: prismaData })
      .then(mapCourseEventMeta);
  }

  updateCourseEventMeta(
    eventId: string,
    data: UpdateCourseEventMetaRequestDto,
  ): Promise<CourseEventMetaDto> {
    const prismaData: Prisma.CourseEventMetaUpdateInput = {
      isSigned: data.isSigned,
      materialsSent: data.materialsSent,
      isBilled: data.isBilled,
      room: data.room,
      className: data.className,
      visioLink: data.visioLink,
    };
    return this.prisma.courseEventMeta
      .update({ where: { eventId }, data: prismaData })
      .then(mapCourseEventMeta);
  }

  deleteCourseEventMeta(eventId: string): Promise<CourseEventMetaDto> {
    return this.prisma.courseEventMeta
      .delete({ where: { eventId } })
      .then(mapCourseEventMeta);
  }
}

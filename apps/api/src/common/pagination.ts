import { PaginationQueryDto } from '../dtos/pagination.dto';

export const DEFAULT_PAGE = 1;
export const DEFAULT_PAGE_SIZE = 20;
export const MAX_PAGE_SIZE = 100;

export type PaginationMeta = {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
};

export type PaginationParams = {
  page: number;
  pageSize: number;
  skip: number;
  take: number;
};

export type PaginatedResult<T> = {
  items: T[];
  pagination: PaginationMeta;
};

export const normalizePagination = (
  query?: PaginationQueryDto,
): PaginationParams => {
  const page = query?.page ?? DEFAULT_PAGE;
  const pageSize = Math.min(
    query?.pageSize ?? DEFAULT_PAGE_SIZE,
    MAX_PAGE_SIZE,
  );
  const skip = (page - 1) * pageSize;

  return { page, pageSize, skip, take: pageSize };
};

export const buildPaginationMeta = (
  params: PaginationParams,
  total: number,
): PaginationMeta => ({
  page: params.page,
  pageSize: params.pageSize,
  total,
  totalPages: total === 0 ? 0 : Math.ceil(total / params.pageSize),
});

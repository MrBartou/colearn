import { PaginationMeta } from './pagination';

export type ResponseError = {
  message: string;
  code?: string;
  details?: unknown;
};

export type ResponseMeta = {
  pagination?: PaginationMeta | null;
} | null;

export type ApiResponse<T> = {
  data: T;
  meta: ResponseMeta;
  error: ResponseError | null;
};

export const createResponse = <T>(
  data: T,
  meta: ResponseMeta = null,
): ApiResponse<T> => ({
  data,
  meta,
  error: null,
});

export const normalizeResponse = (value: unknown): ApiResponse<unknown> => {
  if (value && typeof value === 'object' && 'data' in value) {
    const { data, meta, error } = value as {
      data: unknown;
      meta?: ResponseMeta;
      error?: ResponseError | null;
    };

    return {
      data,
      meta: meta ?? null,
      error: error ?? null,
    };
  }

  return {
    data: value,
    meta: null,
    error: null,
  };
};

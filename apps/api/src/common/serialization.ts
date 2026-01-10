import { Prisma } from '@prisma/client';

export const serializeDateTime = (value: Date): string => value.toISOString();

export const serializeNullableDateTime = (
  value?: Date | null,
): string | null => (value ? value.toISOString() : null);

export const serializeDecimal = (
  value: Prisma.Decimal | number | string,
): string => value.toString();

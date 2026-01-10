import { DateTimeString } from '../scalars';

export interface ContractDto {
  id: string;
  title: string;
  filePath: string;
  signedAt?: DateTimeString | null;
  expiresAt?: DateTimeString | null;
  clientId: string;
  createdAt: DateTimeString;
  updatedAt: DateTimeString;
}
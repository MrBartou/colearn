import { DateTimeString, DecimalString } from '../scalars';

export interface UserDto {
  id: string;
  email: string;
  createdAt: DateTimeString;
  updatedAt: DateTimeString;
  settings?: UserSettingsDto | null;
}

export interface UserSettingsDto {
  id: string;
  userId: string;
  monthlyRevenueGoal: DecimalString;
  taxRate: DecimalString;
  updatedAt: DateTimeString;
}
import { IsDateString, IsOptional, IsString } from 'class-validator';

export class CreateContractRequestDto {
  @IsString()
  title!: string;

  @IsString()
  filePath!: string;

  @IsOptional()
  @IsDateString()
  signedAt?: string | null;

  @IsOptional()
  @IsDateString()
  expiresAt?: string | null;

  @IsString()
  clientId!: string;
}

export class UpdateContractRequestDto {
  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  filePath?: string;

  @IsOptional()
  @IsDateString()
  signedAt?: string | null;

  @IsOptional()
  @IsDateString()
  expiresAt?: string | null;

  @IsOptional()
  @IsString()
  clientId?: string;
}

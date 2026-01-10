import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { ContractDto } from '@colearn/shared';
import { PrismaService } from '../prisma/prisma.service';
import { mapContract, toNullableDateValue } from '../mappers/shared-mappers';
import {
  CreateContractRequestDto,
  UpdateContractRequestDto,
} from '../dtos/contracts.dto';

@Injectable()
export class ContractsService {
  constructor(private readonly prisma: PrismaService) {}

  listContracts(): Promise<ContractDto[]> {
    return this.prisma.contract
      .findMany()
      .then((contracts) => contracts.map(mapContract));
  }

  getContract(id: string): Promise<ContractDto | null> {
    return this.prisma.contract
      .findUnique({ where: { id } })
      .then((contract) => (contract ? mapContract(contract) : null));
  }

  createContract(data: CreateContractRequestDto): Promise<ContractDto> {
    const prismaData: Prisma.ContractCreateInput = {
      title: data.title,
      filePath: data.filePath,
      signedAt: toNullableDateValue(data.signedAt),
      expiresAt: toNullableDateValue(data.expiresAt),
      client: { connect: { id: data.clientId } },
    };
    return this.prisma.contract.create({ data: prismaData }).then(mapContract);
  }

  updateContract(
    id: string,
    data: UpdateContractRequestDto,
  ): Promise<ContractDto> {
    const prismaData: Prisma.ContractUpdateInput = {
      title: data.title,
      filePath: data.filePath,
      signedAt: toNullableDateValue(data.signedAt),
      expiresAt: toNullableDateValue(data.expiresAt),
      ...(data.clientId ? { client: { connect: { id: data.clientId } } } : {}),
    };
    return this.prisma.contract
      .update({ where: { id }, data: prismaData })
      .then(mapContract);
  }

  deleteContract(id: string): Promise<ContractDto> {
    return this.prisma.contract.delete({ where: { id } }).then(mapContract);
  }
}

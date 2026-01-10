import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { ContractDto } from '@colearn/shared';
import { PrismaService } from '../prisma/prisma.service';
import { mapContract, toNullableDateValue } from '../mappers/shared-mappers';
import {
  buildPaginationMeta,
  normalizePagination,
  PaginatedResult,
} from '../common/pagination';
import {
  CreateContractRequestDto,
  UpdateContractRequestDto,
} from '../dtos/contracts.dto';
import { PaginationQueryDto } from '../dtos/pagination.dto';

@Injectable()
export class ContractsService {
  constructor(private readonly prisma: PrismaService) {}

  async listContracts(
    pagination: PaginationQueryDto,
  ): Promise<PaginatedResult<ContractDto>> {
    const params = normalizePagination(pagination);
    const [contracts, total] = await this.prisma.$transaction([
      this.prisma.contract.findMany({ skip: params.skip, take: params.take }),
      this.prisma.contract.count(),
    ]);

    return {
      items: contracts.map(mapContract),
      pagination: buildPaginationMeta(params, total),
    };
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

import { Injectable } from '@nestjs/common';
import { Contract, Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ContractsService {
  constructor(private readonly prisma: PrismaService) {}

  listContracts(): Promise<Contract[]> {
    return this.prisma.contract.findMany();
  }

  getContract(id: string): Promise<Contract | null> {
    return this.prisma.contract.findUnique({ where: { id } });
  }

  createContract(data: Prisma.ContractCreateInput): Promise<Contract> {
    return this.prisma.contract.create({ data });
  }

  updateContract(
    id: string,
    data: Prisma.ContractUpdateInput,
  ): Promise<Contract> {
    return this.prisma.contract.update({ where: { id }, data });
  }

  deleteContract(id: string): Promise<Contract> {
    return this.prisma.contract.delete({ where: { id } });
  }
}

import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { Contract, Prisma } from '@prisma/client';
import { ContractsService } from './contracts.service';

@Controller('contracts')
export class ContractsController {
  constructor(private readonly contractsService: ContractsService) {}

  @Get()
  listContracts(): Promise<Contract[]> {
    return this.contractsService.listContracts();
  }

  @Get(':id')
  getContract(@Param('id') id: string): Promise<Contract | null> {
    return this.contractsService.getContract(id);
  }

  @Post()
  createContract(@Body() data: Prisma.ContractCreateInput): Promise<Contract> {
    return this.contractsService.createContract(data);
  }

  @Put(':id')
  updateContract(
    @Param('id') id: string,
    @Body() data: Prisma.ContractUpdateInput,
  ): Promise<Contract> {
    return this.contractsService.updateContract(id, data);
  }

  @Delete(':id')
  deleteContract(@Param('id') id: string): Promise<Contract> {
    return this.contractsService.deleteContract(id);
  }
}

import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { ContractDto } from '@colearn/shared';
import { ContractsService } from './contracts.service';
import {
  CreateContractRequestDto,
  UpdateContractRequestDto,
} from '../dtos/contracts.dto';

@Controller('contracts')
export class ContractsController {
  constructor(private readonly contractsService: ContractsService) {}

  @Get()
  listContracts(): Promise<ContractDto[]> {
    return this.contractsService.listContracts();
  }

  @Get(':id')
  getContract(@Param('id') id: string): Promise<ContractDto | null> {
    return this.contractsService.getContract(id);
  }

  @Post()
  createContract(@Body() data: CreateContractRequestDto): Promise<ContractDto> {
    return this.contractsService.createContract(data);
  }

  @Put(':id')
  updateContract(
    @Param('id') id: string,
    @Body() data: UpdateContractRequestDto,
  ): Promise<ContractDto> {
    return this.contractsService.updateContract(id, data);
  }

  @Delete(':id')
  deleteContract(@Param('id') id: string): Promise<ContractDto> {
    return this.contractsService.deleteContract(id);
  }
}

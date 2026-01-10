import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { ContractDto } from '@colearn/shared';
import { ContractsService } from './contracts.service';
import { ApiResponse, createResponse } from '../common/response';
import {
  CreateContractRequestDto,
  UpdateContractRequestDto,
} from '../dtos/contracts.dto';
import { PaginationQueryDto } from '../dtos/pagination.dto';

@Controller('contracts')
export class ContractsController {
  constructor(private readonly contractsService: ContractsService) {}

  @Get()
  async listContracts(
    @Query() pagination: PaginationQueryDto,
  ): Promise<ApiResponse<ContractDto[]>> {
    const { items, pagination: paginationMeta } =
      await this.contractsService.listContracts(pagination);
    return createResponse(items, { pagination: paginationMeta });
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

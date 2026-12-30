import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  UseInterceptors,
} from '@nestjs/common';
import { ApiResponse, ApiTags } from '@nestjs/swagger';
import { WebController, WebPermission } from 'src/auth/decorators/web-authorization.decorators';
import { NatsService, RecordsService } from 'src/common';
import { CreateCurrencyTypeDto } from '../dto';

@ApiTags('sales')
@WebController('sales', 'sales')
@UseInterceptors(RecordsService)
@Controller('sales/currencyTypes')
export class CurrencyTypesController {
  constructor(private readonly nats: NatsService) {}

  @Get()
  @WebPermission('read')
  findAll() {
    return this.nats.send('sales.currencyTypes.findAll', {});
  }

  @Get(':id')
  @WebPermission('read')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.nats.send('sales.currencyTypes.findOne', { id });
  }

  @Post()
  @WebPermission('write')
  create(@Body() body: CreateCurrencyTypeDto) {
    return this.nats.send('sales.currencyTypes.create', body);
  }

  @Delete(':id')
  @WebPermission('delete')
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.nats.send('sales.currencyTypes.delete', { id });
  }
}

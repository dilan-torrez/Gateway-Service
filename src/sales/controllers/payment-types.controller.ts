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
import { CreatePaymentTypeDto } from '../dto';

@ApiTags('sales')
@WebController('sales', 'sales')
@UseInterceptors(RecordsService)
@Controller('sales/paymentTypes')
export class PaymentTypesController {
  constructor(private readonly nats: NatsService) {}

  @Get()
  @WebPermission('read')
  @ApiResponse({ status: 200, description: 'Listar tipos de pago' })
  findAll() {
    return this.nats.send('sales.paymentTypes.findAll', {});
  }

  @Get(':id')
  @WebPermission('read')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.nats.send('sales.paymentTypes.findOne', { id });
  }

  @Post()
  @WebPermission('write')
  create(@Body() body: CreatePaymentTypeDto) {
    return this.nats.send('sales.paymentTypes.create', body);
  }

  @Delete(':id')
  @WebPermission('delete')
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.nats.send('sales.paymentTypes.delete', { id });
  }
}

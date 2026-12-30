import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  UseInterceptors,
} from '@nestjs/common';
import { ApiResponse, ApiTags } from '@nestjs/swagger';
import { WebController, WebPermission } from 'src/auth/decorators/web-authorization.decorators';
import { NatsService, RecordsService } from 'src/common';
import { CreateVoucherDto } from '../dto';

@ApiTags('sales')
@WebController('sales', 'sales')
@UseInterceptors(RecordsService)
@Controller('sales/vouchers')
export class VouchersController {
  constructor(private readonly nats: NatsService) {}

  @Get()
  @WebPermission('read')
  @ApiResponse({ status: 200, description: 'Listar vouchers' })
  findAll() {
    return this.nats.send('sales.vouchers.findAll', {});
  }

  @Get(':id')
  @WebPermission('read')
  @ApiResponse({ status: 200, description: 'Obtener un voucher' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.nats.send('sales.vouchers.findOne', { id });
  }

  @Post()
  @WebPermission('write')
  @ApiResponse({ status: 200, description: 'Emitir voucher de una venta pagada' })
  create(@Body() body: CreateVoucherDto) {
    return this.nats.send('sales.vouchers.create', body);
  }
}

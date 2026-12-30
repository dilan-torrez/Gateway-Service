import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Query,
  UseInterceptors,
} from '@nestjs/common';
import { ApiResponse, ApiTags } from '@nestjs/swagger';
import { WebController, WebPermission } from 'src/auth/decorators/web-authorization.decorators';
import { NatsService, RecordsService } from 'src/common';
import { CreateProductDto } from '../dto';

@ApiTags('sales')
@WebController('sales', 'sales')
@UseInterceptors(RecordsService)
@Controller('sales/products')
export class ProductsController {
  constructor(private readonly nats: NatsService) {}

  @Get()
  @WebPermission('read')
  @ApiResponse({ status: 200, description: 'Listar productos' })
  findAll(@Query('isValid') isValid?: string) {
    return this.nats.send('sales.products.findAll', {
      isValid: isValid === undefined ? undefined : isValid === 'true',
    });
  }

  @Get(':id')
  @WebPermission('read')
  @ApiResponse({ status: 200, description: 'Obtener un producto' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.nats.send('sales.products.findOne', { id });
  }

  @Post()
  @WebPermission('write')
  @ApiResponse({ status: 200, description: 'Crear un producto' })
  create(@Body() body: CreateProductDto) {
    return this.nats.send('sales.products.create', body);
  }

  @Delete(':id')
  @WebPermission('delete')
  @ApiResponse({ status: 200, description: 'Eliminar un producto' })
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.nats.send('sales.products.delete', { id });
  }
}

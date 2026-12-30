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
import { ApiTags } from '@nestjs/swagger';
import { WebController, WebPermission } from 'src/auth/decorators/web-authorization.decorators';
import { NatsService, RecordsService } from 'src/common';
import { CreateUnitInstitutionDto } from '../dto';

@ApiTags('sales')
@WebController('sales', 'sales')
@UseInterceptors(RecordsService)
@Controller('sales/unitInstitutions')
export class UnitInstitutionsController {
  constructor(private readonly nats: NatsService) {}

  @Get()
  @WebPermission('read')
  findAll() {
    return this.nats.send('sales.unitInstitutions.findAll', {});
  }

  @Get(':id')
  @WebPermission('read')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.nats.send('sales.unitInstitutions.findOne', { id });
  }

  @Post()
  @WebPermission('write')
  create(@Body() body: CreateUnitInstitutionDto) {
    return this.nats.send('sales.unitInstitutions.create', body);
  }

  @Delete(':id')
  @WebPermission('delete')
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.nats.send('sales.unitInstitutions.delete', { id });
  }
}

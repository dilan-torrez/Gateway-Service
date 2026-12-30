import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Query,
  Req,
  Res,
  UseInterceptors,
} from '@nestjs/common';
import { Response } from 'express';
import { ApiProduces, ApiResponse, ApiTags } from '@nestjs/swagger';
import { WebController, WebPermission } from 'src/auth/decorators/web-authorization.decorators';
import { NatsService, PdfBufferService, RecordsService } from 'src/common';
import { reciboFormal } from 'src/common/templates';
import {
  CreateSaleDto,
  FindPendingQrQueryDto,
  FindQrAuditQueryDto,
  FindSalesQueryDto,
  GenerateQrDto,
  GetQrStatusQueryDto,
} from '../dto';

@ApiTags('sales')
@WebController('sales', 'sales')
@UseInterceptors(RecordsService)
@Controller('sales')
export class SalesController {
  constructor(
    private readonly nats: NatsService,
    private readonly pdfBuffer: PdfBufferService,
  ) {}

  @Get('persons/search/:value/:type')
  @WebPermission('read')
  @ApiResponse({ status: 200, description: 'Buscar persona para una venta' })
  searchPerson(
    @Param('value') value: string,
    @Param('type') type: string,
  ) {
    return this.nats.send('person.search', { value, type });
  }

  @Get('persons/:personId/affiliates')
  @WebPermission('read')
  @ApiResponse({ status: 200, description: 'Afiliado relacionado con la persona' })
  findPersonAffiliates(
    @Param('personId', ParseIntPipe) personId: number,
  ) {
    return this.nats.send('person.findAffiliates', { id: personId });
  }

  @Get('persons/:uuid/details')
  @WebPermission('read')
  @ApiResponse({ status: 200, description: 'Datos de la persona para una venta' })
  findPerson(@Param('uuid') uuid: string) {
    return this.nats.send('person.findOneWithFeatures', { uuid });
  }

  @Post('qr/generate')
  @WebPermission('write')
  @ApiResponse({ status: 200, description: 'Generar QR BCB para una venta pendiente' })
  generateQr(@Body() body: GenerateQrDto) {
    return this.nats.send('sales.qr.generate', body);
  }

  @Get('qr/status')
  @WebPermission('read')
  @ApiResponse({ status: 200, description: 'Consultar estado del QR y de la venta' })
  qrStatus(@Query() query: GetQrStatusQueryDto) {
    return this.nats.send('sales.qr.status', query);
  }

  @Get('qr/pending')
  @WebPermission('read')
  @ApiResponse({ status: 200, description: 'Listar QR pendientes' })
  qrPending(@Query() query: FindPendingQrQueryDto) {
    return this.nats.send('sales.qr.pending', query);
  }

  @Get('qrAudit')
  @WebPermission('read')
  @ApiResponse({ status: 200, description: 'Auditoría de operaciones QR/BCB' })
  qrAudit(@Query() query: FindQrAuditQueryDto) {
    return this.nats.send('sales.qrAudit.findAll', query);
  }

  @Get('voucherPdf/:saleId')
  @WebPermission('read')
  @ApiProduces('application/pdf')
  @ApiResponse({
    status: 200,
    description: 'Voucher de la venta en PDF',
    schema: { type: 'string', format: 'binary' },
  })
  async voucherPdf(
    @Param('saleId', ParseIntPipe) saleId: number,
    @Res() res: Response,
  ) {
    const result = await this.nats.firstValue('sales.voucherPdf', { saleId });
    if (result?.error) {
      throw new BadRequestException(
        result.message ?? 'No se pudo generar el voucher en PDF',
      );
    }

    const buffer = await this.pdfBuffer.generatePdfBuffer(
      reciboFormal(result.data),
    );

    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': `inline; filename="voucher-${saleId}.pdf"`,
      'Content-Length': buffer.length,
    });

    res.send(buffer);
  }

  @Get('sales')
  @WebPermission('read')
  @ApiResponse({ status: 200, description: 'Listar ventas' })
  findAll(@Query() filters: FindSalesQueryDto) {
    return this.nats.send('sales.sales.findAll', filters);
  }

  @Get('reports/byUnitProduct')
  @WebPermission('read')
  @ApiResponse({ status: 200, description: 'Reporte de productos vendidos por unidad' })
  reportByUnitProduct() {
    return this.nats.send('sales.reports.byUnitProduct', {});
  }

  @Get('reports/salesWithCorrelatives')
  @WebPermission('read')
  @ApiResponse({ status: 200, description: 'Ventas con correlativos de producto y voucher' })
  reportSalesWithCorrelatives() {
    return this.nats.send('sales.reports.salesWithCorrelatives', {});
  }

  @Get('productCorrelatives')
  @WebPermission('read')
  @ApiResponse({ status: 200, description: 'Listar correlativos de productos' })
  findProductCorrelatives(@Query() filters: any) {
    return this.nats.send('sales.productCorrelatives.findAll', filters);
  }

  @Get('voucherCorrelatives')
  @WebPermission('read')
  @ApiResponse({ status: 200, description: 'Listar correlativos de vouchers' })
  findVoucherCorrelatives(@Query() filters: any) {
    return this.nats.send('sales.voucherCorrelatives.findAll', filters);
  }

  @Get('sales/:id')
  @WebPermission('read')
  @ApiResponse({ status: 200, description: 'Obtener una venta' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.nats.send('sales.sales.findOne', { id });
  }

  @Post('sales')
  @WebPermission('write')
  @ApiResponse({ status: 200, description: 'Crear una venta' })
  create(@Body() body: CreateSaleDto, @Req() req: any) {
    return this.nats.send('sales.sales.create', {
      ...body,
      createdBy: req.user?.username,
    });
  }


}

import { Module } from '@nestjs/common';
import { WebAuthorizationGuard } from 'src/auth/guards';
import { RecordsService } from 'src/common';
import { ProductsController } from './controllers/products.controller';
import { CurrencyTypesController } from './controllers/currency-types.controller';
import { PaymentTypesController } from './controllers/payment-types.controller';
import { UnitInstitutionsController } from './controllers/unit-institutions.controller';
import { VouchersController } from './controllers/vouchers.controller';
import { SalesController } from './controllers/sales.controller';

@Module({
  controllers: [
    ProductsController,
    CurrencyTypesController,
    PaymentTypesController,
    UnitInstitutionsController,
    VouchersController,
    SalesController,
  ],
  providers: [WebAuthorizationGuard, RecordsService],
})
export class SalesModule {}

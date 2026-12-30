import { Type } from 'class-transformer';
import { IsIn, IsInt, IsOptional, IsString } from 'class-validator';

export class FindSalesQueryDto {
  @IsOptional()
  @IsIn(['PENDIENTE', 'PAGADO', 'EXPIRADO'])
  state?: 'PENDIENTE' | 'PAGADO' | 'EXPIRADO';

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  productId?: number;

  @IsOptional()
  @IsString()
  personNup?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  personId?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  paymentTypeId?: number;

  @IsOptional()
  @IsString()
  code?: string;

  @IsOptional()
  @IsString()
  gestion?: string;
}

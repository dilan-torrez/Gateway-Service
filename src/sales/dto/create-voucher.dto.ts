import { IsInt } from 'class-validator';

export class CreateVoucherDto {
  @IsInt()
  saleId: number;
}

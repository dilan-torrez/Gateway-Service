import { IsInt } from 'class-validator';

export class GenerateQrDto {
  @IsInt()
  saleId: number;
}

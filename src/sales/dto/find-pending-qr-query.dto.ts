import { Type } from 'class-transformer';
import { IsInt, IsOptional } from 'class-validator';

export class FindPendingQrQueryDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  personId?: number;
}

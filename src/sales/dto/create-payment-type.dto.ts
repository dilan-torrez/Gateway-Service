import { IsBoolean, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreatePaymentTypeDto {
  @IsString()
  @MaxLength(100)
  name: string;

  @IsString()
  @MaxLength(30)
  shortname: string;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}

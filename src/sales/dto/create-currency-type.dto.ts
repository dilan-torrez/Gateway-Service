import { IsBoolean, IsOptional, IsString, Matches, MaxLength } from 'class-validator';

export class CreateCurrencyTypeDto {
  @IsString()
  @MaxLength(50)
  name: string;

  @IsString()
  @Matches(/^[A-Z]{3}$/)
  shortname: string;

  @IsOptional()
  @IsString()
  @MaxLength(10)
  symbol?: string;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}

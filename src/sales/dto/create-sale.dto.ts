import {
  IsInt,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
} from 'class-validator';

export class CreateSaleDto {
  @IsInt()
  productId: number;

  @IsInt()
  currencyTypeId: number;

  @IsInt()
  paymentTypeId: number;

  @IsOptional()
  @IsInt()
  unitInstitutionId?: number;

  @IsOptional()
  @IsInt()
  financialEntityId?: number;

  @IsString()
  @MaxLength(30)
  personNup: string;

  @IsInt()
  personId: number;

  @IsUUID()
  personUuid: string;

  @IsString()
  @MaxLength(255)
  personFullName: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  personPhone?: string;

  @IsString()
  @MaxLength(20)
  personIdentityCard: string;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  personAccountNumber?: string;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  accountNumber?: string;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  bankReceiptNumber?: string;

  @IsString()
  @MaxLength(255)
  clientName: string;

  @IsOptional()
  @IsString()
  @MaxLength(20)
  clientIdentityCard?: string;

  @IsOptional()
  @IsString()
  pathFile?: string;
}

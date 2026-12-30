import { IsInt, IsString, MaxLength } from 'class-validator';

export class CreateUnitInstitutionDto {
  @IsString()
  @MaxLength(150)
  name: string;

  @IsString()
  @MaxLength(30)
  shortname: string;

  @IsInt()
  financialEntityId: number;

  @IsInt()
  accountId: number;

  @IsInt()
  currencyTypeId: number;
}

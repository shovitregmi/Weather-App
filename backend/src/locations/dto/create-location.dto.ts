import { IsString, IsNumber, IsBoolean, IsOptional } from "class-validator";

export class CreateLocationDto {
  @IsString()
  name!: string;

  @IsNumber()
  latitude!: number;

  @IsNumber()
  longitude!: number;

  @IsBoolean()
  @IsOptional()
  isDefault?: boolean;
}

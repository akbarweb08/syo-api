import { IsString, IsNumber, IsOptional, IsNotEmpty, IsJSON } from 'class-validator';

export class CreateActivityLogDto {
  @IsOptional()
  @IsNumber()
  user_id?: number;

  @IsNotEmpty()
  @IsString()
  action: string;

  @IsOptional()
  @IsString()
  table_name?: string;

  @IsOptional()
  @IsNumber()
  record_id?: number;

  @IsOptional()
  @IsJSON()
  old_values?: object;

  @IsOptional()
  @IsJSON()
  new_values?: object;

  @IsOptional()
  @IsString()
  ip_address?: string;

  @IsOptional()
  @IsString()
  user_agent?: string;
}
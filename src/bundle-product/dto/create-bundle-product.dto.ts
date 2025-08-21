import { IsNotEmpty, IsNumber } from 'class-validator';

export class CreateBundleProductDto {
  @IsNotEmpty()
  @IsNumber()
  bundle_id: number;

  @IsNotEmpty()
  @IsNumber()
  product_id: number;

  @IsNotEmpty()
  @IsNumber()
  quantity: number;
}
import { IsNotEmpty, IsNumber } from 'class-validator';

export class CreateBookingItemDto {
  @IsNotEmpty()
  @IsNumber()
  booking_id: number;

  @IsNotEmpty()
  @IsNumber()
  product_id: number;

  @IsNotEmpty()
  @IsNumber()
  quantity: number;

  @IsNotEmpty()
  @IsNumber()
  price_per_day: number;

  @IsNotEmpty()
  @IsNumber()
  total_price: number;
}
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BookingItemService } from './booking-item.service';
import { BookingItemController } from './booking-item.controller';
import { BookingItem } from '../database/entities/booking-item.entity';

@Module({
  imports: [TypeOrmModule.forFeature([BookingItem])],
  providers: [BookingItemService],
  controllers: [BookingItemController],
  exports: [BookingItemService],
})
export class BookingItemModule {}
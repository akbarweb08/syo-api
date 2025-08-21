import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BookingItem } from '../database/entities/booking-item.entity';
import { CreateBookingItemDto } from './dto/create-booking-item.dto';
import { UpdateBookingItemDto } from './dto/update-booking-item.dto';

@Injectable()
export class BookingItemService {
  constructor(
    @InjectRepository(BookingItem)
    private bookingItemRepository: Repository<BookingItem>,
  ) {}

  async create(createBookingItemDto: CreateBookingItemDto): Promise<BookingItem> {
    const bookingItem = this.bookingItemRepository.create(createBookingItemDto);
    return this.bookingItemRepository.save(bookingItem);
  }

  async findAll(): Promise<BookingItem[]> {
    return this.bookingItemRepository.find();
  }

  async findOne(id: number): Promise<BookingItem> {
    const bookingItem = await this.bookingItemRepository.findOne({ where: { id } });
    if (!bookingItem) {
      throw new NotFoundException(`BookingItem with ID ${id} not found`);
    }
    return bookingItem;
  }

  async update(id: number, updateBookingItemDto: UpdateBookingItemDto): Promise<BookingItem> {
    const bookingItem = await this.findOne(id);
    this.bookingItemRepository.merge(bookingItem, updateBookingItemDto);
    return this.bookingItemRepository.save(bookingItem);
  }

  async remove(id: number): Promise<void> {
    const result = await this.bookingItemRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`BookingItem with ID ${id} not found`);
    }
  }
}
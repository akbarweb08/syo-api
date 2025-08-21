import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ActivityLog } from '../database/entities/activity-log.entity';
import { CreateActivityLogDto } from './dto/create-activity-log.dto';
import { UpdateActivityLogDto } from './dto/update-activity-log.dto';

@Injectable()
export class ActivityLogService {
  constructor(
    @InjectRepository(ActivityLog)
    private activityLogRepository: Repository<ActivityLog>,
  ) {}

  async create(createActivityLogDto: CreateActivityLogDto): Promise<ActivityLog> {
    const activityLog = this.activityLogRepository.create(createActivityLogDto);
    return this.activityLogRepository.save(activityLog);
  }

  async findAll(): Promise<ActivityLog[]> {
    return this.activityLogRepository.find();
  }

  async findOne(id: number): Promise<ActivityLog> {
    const activityLog = await this.activityLogRepository.findOne({ where: { id } });
    if (!activityLog) {
      throw new NotFoundException(`ActivityLog with ID ${id} not found`);
    }
    return activityLog;
  }

  async update(id: number, updateActivityLogDto: UpdateActivityLogDto): Promise<ActivityLog> {
    const activityLog = await this.findOne(id);
    this.activityLogRepository.merge(activityLog, updateActivityLogDto);
    return this.activityLogRepository.save(activityLog);
  }

  async remove(id: number): Promise<void> {
    const result = await this.activityLogRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`ActivityLog with ID ${id} not found`);
    }
  }
}
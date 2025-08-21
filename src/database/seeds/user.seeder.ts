import { DataSource, Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from '/Users/makbar/Documents/Project/sy-outdoor/syo-api/src/database/entities/user.entity';
import { BaseSeeder } from './base.seeder';

export class UserSeeder extends BaseSeeder {
  async run(dataSource: DataSource): Promise<void> {
    const userRepository: Repository<User> = dataSource.getRepository(User);

    const users = [
      {
        username: 'admin',
        email: 'admin@tentarental.com',
        password: 'admin123',
        full_name: 'Administrator',
        role: 'admin' as const,
        phone: '081234567890',
      },
      {
        username: 'customer1',
        email: 'customer1@example.com',
        password: 'customer123',
        full_name: 'John Doe',
        role: 'customer' as const,
        phone: '081234567891',
      },
    ];

    for (const userData of users) {
      const existingUser = await userRepository.findOne({
        where: [
          { username: userData.username },
          { email: userData.email },
        ],
      });

      if (!existingUser) {
        const hashedPassword = await bcrypt.hash(userData.password, 10);
        const user = userRepository.create({
          ...userData,
          password: hashedPassword,
        });
        await userRepository.save(user);
        console.log(`✅ User "${userData.username}" created`);
      } else {
        console.log(`⚠️  User "${userData.username}" already exists`);
      }
    }
  }
}
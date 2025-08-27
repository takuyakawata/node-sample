import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { Todo } from '../todos/entities/todo.entity';

export const databaseConfig: TypeOrmModuleOptions = {
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT) || 5432,
  username: process.env.DB_USERNAME || 'todouser',
  password: process.env.DB_PASSWORD || 'todopass',
  database: process.env.DB_DATABASE || 'todoapp',
  entities: [Todo],
  synchronize: true, // 本番環境では false にする
  logging: true,
};
import { Module } from '@nestjs/common';
import { TodosService } from './todos.service';
import { TodosController } from './todos.controller';

// Todoモジュール - コントローラーとサービスをまとめて管理
@Module({
  controllers: [TodosController],
  providers: [TodosService],
})
export class TodosModule {}
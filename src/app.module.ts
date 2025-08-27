import { Module, ValidationPipe } from '@nestjs/common';
import { APP_PIPE } from '@nestjs/core';
import { TodosModule } from './todos/todos.module';

@Module({
  imports: [TodosModule], // TodosModuleをインポート
  providers: [
    // グローバルなバリデーションパイプを設定
    {
      provide: APP_PIPE,
      useClass: ValidationPipe,
    },
  ],
})
export class AppModule {}
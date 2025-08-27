import { Module, ValidationPipe } from '@nestjs/common';
import { APP_PIPE } from '@nestjs/core';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { TodosModule } from './todos/todos.module';
import { databaseConfig } from './database/database.config';

@Module({
  imports: [
    // 環境変数の設定
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    // TypeORM設定
    TypeOrmModule.forRoot(databaseConfig),
    // TodosModuleをインポート
    TodosModule,
  ],
  providers: [
    // グローバルなバリデーションパイプを設定
    {
      provide: APP_PIPE,
      useClass: ValidationPipe,
    },
  ],
})
export class AppModule {}
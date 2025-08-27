import { IsNotEmpty, IsString } from 'class-validator';

// Todo作成時のリクエストデータの形式を定義するDTO
export class CreateTodoDto {
  @IsNotEmpty({ message: 'タイトルは必須です' })
  @IsString({ message: 'タイトルは文字列である必要があります' })
  title: string;

  @IsString({ message: '説明は文字列である必要があります' })
  description?: string;
}
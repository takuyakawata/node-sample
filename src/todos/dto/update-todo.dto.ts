import { IsBoolean, IsOptional, IsString } from 'class-validator';

// Todo更新時のリクエストデータの形式を定義するDTO
export class UpdateTodoDto {
  @IsOptional()
  @IsString({ message: 'タイトルは文字列である必要があります' })
  title?: string;

  @IsOptional()
  @IsString({ message: '説明は文字列である必要があります' })
  description?: string;

  @IsOptional()
  @IsBoolean({ message: '完了状態はboolean値である必要があります' })
  completed?: boolean;
}
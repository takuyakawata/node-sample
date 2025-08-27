import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { Todo } from './entities/todo.entity';

@Injectable()
export class TodosService {
  // インメモリデータベースとして配列を使用
  private todos: Todo[] = [];
  private idCounter = 1;

  // 全てのTodoを取得
  findAll(): Todo[] {
    return this.todos;
  }

  // IDでTodoを検索
  findOne(id: number): Todo {
    const todo = this.todos.find(todo => todo.id === id);
    if (!todo) {
      throw new NotFoundException(`ID ${id} のTodoが見つかりません`);
    }
    return todo;
  }

  // 新しいTodoを作成
  create(createTodoDto: CreateTodoDto): Todo {
    const newTodo = new Todo(
      this.idCounter++,
      createTodoDto.title,
      createTodoDto.description
    );
    this.todos.push(newTodo);
    return newTodo;
  }

  // 既存のTodoを更新
  update(id: number, updateTodoDto: UpdateTodoDto): Todo {
    const todo = this.findOne(id); // 存在チェック
    
    // 更新可能なフィールドを更新
    if (updateTodoDto.title !== undefined) {
      todo.title = updateTodoDto.title;
    }
    if (updateTodoDto.description !== undefined) {
      todo.description = updateTodoDto.description;
    }
    if (updateTodoDto.completed !== undefined) {
      todo.completed = updateTodoDto.completed;
    }
    
    todo.updatedAt = new Date();
    return todo;
  }

  // Todoを削除
  remove(id: number): void {
    const todoIndex = this.todos.findIndex(todo => todo.id === id);
    if (todoIndex === -1) {
      throw new NotFoundException(`ID ${id} のTodoが見つかりません`);
    }
    this.todos.splice(todoIndex, 1);
  }
}
import { Injectable } from '@nestjs/common';
import { Todo } from './user.interface';

@Injectable()
export class UserService {
  private todos: Todo[] = [
    { id: 1, title: 'Belajar NestJS', status: 'pending' },
    { id: 2, title: 'Membuat API Todo', status: 'done' },
    { id: 3, title: 'Testing dengan Postman', status: 'pending' },
  ];
  private nextId = 4;

  findAll(): Todo[] {
    return this.todos;
  }

  findOne(id: number): Todo | null {
    const todo = this.todos.find((t) => t.id === id);
    return todo || null;
  }

  create(title: string, status: string): Todo {
    const newTodo: Todo = {
      id: this.nextId,
      title: title,
      status: status || 'pending',
    };
    this.nextId++;
    this.todos.push(newTodo);
    return newTodo;
  }

  update(id: number, title?: string, status?: string): Todo | null {
    const todoIndex = this.todos.findIndex((t) => t.id === id);
    if (todoIndex >= 0) {
      if (title) {
        this.todos[todoIndex].title = title;
      }
      if (status) {
        this.todos[todoIndex].status = status;
      }
      return this.todos[todoIndex];
    }
    return null;
  }

  remove(id: number): boolean {
    const index = this.todos.findIndex((t) => t.id === id);
    if (index >= 0) {
      this.todos.splice(index, 1);
      return true;
    }
    return false;
  }
}

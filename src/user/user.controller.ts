import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  ParseIntPipe,
} from '@nestjs/common';
import { UserService } from './user.service';
import type { Todo } from './user.interface';

@Controller('todos')
export class UserController {
  constructor(private userService: UserService) {}

  @Get()
  getAllTodos(): Todo[] {
    return this.userService.findAll();
  }

  @Get(':id')
  getTodo(@Param('id') id: string): Todo | null {
    const todoId = parseInt(id);
    return this.userService.findOne(todoId);
  }

  @Post()
  createTodo(@Body() body: { title: string; status?: string }): Todo {
    return this.userService.create(body.title, body.status || 'pending');
  }

  @Put(':id')
  updateTodo(@Param('id', ParseIntPipe) id: number, @Body() td: Todo) {
    return this.userService.update(id, td.title, td.status);
  }

  @Delete(':id')
  deleteTodo(@Param('id') id: string): { message: string } {
    const todoId = parseInt(id);
    const result = this.userService.remove(todoId);
    if (result) {
      return { message: 'Todo deleted' };
    } else {
      return { message: 'Todo not found' };
    }
  }
}

import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { TodosService } from './todos.service';

@Controller('todos')
export class TodosController {
  constructor(private readonly todosService: TodosService) {}

  @Post('/')
  createTodo(@Body() body: any) {
    return this.todosService.createTodo(body);
  }

  @Get('/')
  getTodos(@Query('status') status?: string) {
    return this.todosService.getTodos(status);
  }

  @Get('/count')
  getTodosCount(@Query('status') status?: string) {
    return this.todosService.getTodosCount(status);
  }

  @Get('/:id')
  getTodo(@Param('id') id: string) {
    return this.todosService.getTodo(id);
  }

  @Put('/:id')
  updateTodo(@Param('id') id: string, @Body() body: any) {
    return this.todosService.updateTodo(id, body);
  }

  @Delete('/:id')
  deleteTodo(@Param('id') id: string) {
    return this.todosService.deleteTodo(id);
  }
}

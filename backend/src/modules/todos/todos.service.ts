import {
  Inject,
  Injectable,
  InternalServerErrorException,
  HttpStatus,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { drizzle } from 'drizzle-orm/node-postgres';
import { eq, count } from 'drizzle-orm';
import { todos } from '../../../drizzle/schema';
import { z } from 'zod';
import { insertTodoSchema, updateTodoSchema, statusSchema } from './validation';

@Injectable()
export class TodosService {
  constructor(@Inject('DATABASE') private db: ReturnType<typeof drizzle>) {}

  async createTodo(requestBody: unknown) {
    try {
      const validatedBody = insertTodoSchema.parse(requestBody);
      await this.db.insert(todos).values(validatedBody);
      return {
        message: 'Todo created successfully',
        status: HttpStatus.CREATED,
      };
    } catch (error) {
      if (error instanceof z.ZodError) {
        throw new BadRequestException(error.message);
      }
      throw new InternalServerErrorException('Failed to create todo');
    }
  }

  async getTodos(status?: string) {
    try {
      const validatedStatus = statusSchema.parse(status);
      if (validatedStatus === undefined || validatedStatus === 'all') {
        return await this.db.select().from(todos);
      } else if (validatedStatus === 'active') {
        return await this.db
          .select()
          .from(todos)
          .where(eq(todos.status, 'active'));
      } else if (validatedStatus === 'completed') {
        return await this.db
          .select()
          .from(todos)
          .where(eq(todos.status, 'completed'));
      }
    } catch (error) {
      if (error instanceof z.ZodError) {
        throw new BadRequestException(error.message);
      }
      throw new InternalServerErrorException('Failed to get todos');
    }
  }

  async getTodo(id: string) {
    try {
      const todo = await this.db
        .select()
        .from(todos)
        .where(eq(todos.id, Number(id)))
        .limit(1);

      if (todo.length === 0) {
        throw new NotFoundException('Todo not found');
      }

      return todo[0];
    } catch (error) {
      console.error(error);
      throw new InternalServerErrorException('Failed to get todo');
    }
  }

  async getTodosCount(status?: string) {
    try {
      let result: { count: number }[];
      if (status === undefined || status === 'all') {
        result = await this.db.select({ count: count() }).from(todos);
      } else if (status === 'active') {
        result = await this.db
          .select({ count: count() })
          .from(todos)
          .where(eq(todos.status, 'active'));
      } else if (status === 'completed') {
        result = await this.db
          .select({ count: count() })
          .from(todos)
          .where(eq(todos.status, 'completed'));
      } else {
        throw new BadRequestException('Invalid status');
      }

      return result[0] || { count: 0 };
    } catch (error) {
      console.error(error);
      throw new InternalServerErrorException('Failed to get todos count');
    }
  }

  async updateTodo(id: string, requestBody: unknown) {
    try {
      const validatedBody = updateTodoSchema.parse(requestBody);
      await this.db
        .update(todos)
        .set(validatedBody)
        .where(eq(todos.id, Number(id)));
      return {
        message: 'Todo updated successfully',
        status: HttpStatus.OK,
      };
    } catch (error) {
      if (error instanceof z.ZodError) {
        throw new BadRequestException(error.message);
      }
      throw new InternalServerErrorException('Failed to update todo');
    }
  }

  async deleteTodo(id: string) {
    try {
      await this.db.delete(todos).where(eq(todos.id, Number(id)));
      return {
        message: 'Todo deleted successfully',
        status: HttpStatus.NO_CONTENT,
      };
    } catch (error) {
      console.error(error);
      throw new InternalServerErrorException('Failed to delete todo');
    }
  }
}

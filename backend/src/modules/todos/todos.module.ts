import { Module } from '@nestjs/common';
import { TodosController } from './todos.controller';
import { TodosService } from './todos.service';
import { DbModule } from '../db/db.module';

@Module({
  imports: [DbModule],
  controllers: [TodosController],
  providers: [TodosService],
})
export class TodosModule {}

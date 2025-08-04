import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { DbModule } from './modules/db/db.module';
import { TodosModule } from './modules/todos/todos.module';

@Module({
  imports: [DbModule, TodosModule, ConfigModule.forRoot({ isGlobal: true })],
  controllers: [AppController],
  providers: [],
})
export class AppModule {}

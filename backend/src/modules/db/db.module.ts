import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { drizzle } from 'drizzle-orm/node-postgres';
import * as schema from '../../../drizzle/schema';

@Module({
  imports: [ConfigModule],
  controllers: [],
  providers: [
    {
      provide: 'DATABASE',
      useFactory: () => {
        return drizzle(process.env.DATABASE_URL!, { schema });
      },
    },
  ],
  exports: ['DATABASE'],
})
export class DbModule {}

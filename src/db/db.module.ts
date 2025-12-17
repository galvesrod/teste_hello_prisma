import { Module } from '@nestjs/common';
import { PrismaProviderTs } from './prisma.provider.ts';

@Module({
  providers: [PrismaProviderTs]
})
export class DbModule {}

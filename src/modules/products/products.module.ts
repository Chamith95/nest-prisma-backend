import { Module } from '@nestjs/common';
import { PrismaModule } from '@prisma/prisma.module';
import { ProductsController } from './products.controller';
import { ProductsService } from './product.service';
import { ResponseService } from '../../shared/services/response-service/response-service.service';

@Module({
  imports: [PrismaModule],
  controllers: [ProductsController],
  providers: [ProductsService, ResponseService],
  exports: [ProductsService],
})
export class ProductsModule {}

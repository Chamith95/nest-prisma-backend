import { Injectable } from '@nestjs/common';
import { NotFoundException } from '../../shared/exceptions/api-exception';
import { PrismaService } from '@prisma/prisma.service';
import {
  CreateProductDto,
  ProductResponseDto,
  UpdateProductDto,
} from './dtos/product.dto';
import { Prisma } from '@prisma/client';

@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(
    createProductDto: CreateProductDto,
  ): Promise<ProductResponseDto> {
    const product = await this.prisma.product.create({
      data: {
        ...createProductDto,
        price: createProductDto.price,
        weight: createProductDto.weight,
      },
    });
    return product;
  }

  async findAll(): Promise<ProductResponseDto[]> {
    console.log('findAll');
    return this.prisma.product.findMany({
      where: { isActive: true },
      orderBy: { createdAt: Prisma.SortOrder.desc },
    });
  }

  async findOne(id: string): Promise<ProductResponseDto> {
    const product = await this.prisma.product.findUnique({
      where: { id },
    });

    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }

    return product;
  }

  async update(
    id: string,
    updateProductDto: UpdateProductDto,
  ): Promise<ProductResponseDto> {
    await this.findOne(id);

    const product = await this.prisma.product.update({
      where: { id },
      data: {
        ...updateProductDto,
        price: updateProductDto.price,
        weight: updateProductDto.weight,
      },
    });

    return product;
  }

  async remove(id: string): Promise<void> {
    await this.findOne(id);

    await this.prisma.product.delete({
      where: { id },
    });
  }

  async findByCategory(category: string): Promise<ProductResponseDto[]> {
    return this.prisma.product.findMany({
      where: {
        category: { equals: category, mode: 'insensitive' },
        isActive: true,
      },
      orderBy: { createdAt: Prisma.SortOrder.desc },
    });
  }

  async searchProducts(query: string): Promise<ProductResponseDto[]> {
    return this.prisma.product.findMany({
      where: {
        OR: [
          { name: { contains: query, mode: 'insensitive' } },
          { description: { contains: query, mode: 'insensitive' } },
          { category: { contains: query, mode: 'insensitive' } },
          { brand: { contains: query, mode: 'insensitive' } },
        ],
        isActive: true,
      },
      orderBy: { createdAt: Prisma.SortOrder.desc },
    });
  }
}

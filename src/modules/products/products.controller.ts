import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import { ProductsService } from './product.service';
import {
  CreateProductDto,
  UpdateProductDto,
  ProductResponseDto,
} from './dtos/product.dto';
import {
  ApiResponseDto,
  ErrorResponseDto,
} from '../../shared/dtos/api-response.dto';
import { ResponseService } from '../../shared/services/response-service/response-service.service';
import { PRODUCT_MESSAGES } from '../types/constants';

@ApiTags('products')
@Controller('products')
export class ProductsController {
  constructor(
    private readonly productsService: ProductsService,
    private readonly responseService: ResponseService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Create a new product' })
  @ApiResponse({
    status: 201,
    description: 'Product created successfully',
    type: ApiResponseDto<ProductResponseDto>,
  })
  @ApiResponse({
    status: 400,
    description: 'Bad request',
    type: ErrorResponseDto,
  })
  async create(
    @Body() createProductDto: CreateProductDto,
  ): Promise<ApiResponseDto<ProductResponseDto>> {
    const product = await this.productsService.create(createProductDto);
    return this.responseService.createResponse(
      product,
      PRODUCT_MESSAGES.CREATE_SUCCESS_MESSAGE,
    );
  }

  @Get()
  @ApiOperation({ summary: 'Get all products' })
  @ApiResponse({
    status: 200,
    description: 'Products retrieved successfully',
    type: ApiResponseDto<ProductResponseDto[]>,
  })
  async findAll(): Promise<ApiResponseDto<ProductResponseDto[]>> {
    const products = await this.productsService.findAll();
    return this.responseService.createResponse(
      products,
      PRODUCT_MESSAGES.GET_ALL_SUCCESS_MESSAGE,
    );
  }

  @Get('search')
  @ApiOperation({ summary: 'Search products' })
  @ApiQuery({ name: 'q', description: 'Search query' })
  @ApiResponse({
    status: 200,
    description: 'Products found',
    type: ApiResponseDto<ProductResponseDto[]>,
  })
  async searchProducts(
    @Query('q') query: string,
  ): Promise<ApiResponseDto<ProductResponseDto[]>> {
    const products = await this.productsService.searchProducts(query);
    return this.responseService.createResponse(
      products,
      PRODUCT_MESSAGES.SEARCH_SUCCESS_MESSAGE,
    );
  }

  @Get('category/:category')
  @ApiOperation({ summary: 'Get products by category' })
  @ApiParam({ name: 'category', description: 'Product category' })
  @ApiResponse({
    status: 200,
    description: 'Products found',
    type: ApiResponseDto<ProductResponseDto[]>,
  })
  async findByCategory(
    @Param('category') category: string,
  ): Promise<ApiResponseDto<ProductResponseDto[]>> {
    const products = await this.productsService.findByCategory(category);
    return this.responseService.createResponse(
      products,
      PRODUCT_MESSAGES.GET_BY_CATEGORY_SUCCESS_MESSAGE,
    );
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a product by id' })
  @ApiParam({ name: 'id', description: 'Product ID' })
  @ApiResponse({
    status: 200,
    description: 'Product found',
    type: ApiResponseDto<ProductResponseDto>,
  })
  @ApiResponse({
    status: 404,
    description: 'Product not found',
    type: ErrorResponseDto,
  })
  async findOne(@Param('id') id: string): Promise<any> {
    const product = await this.productsService.findOne(id);
    return this.responseService.createResponse(
      product,
      PRODUCT_MESSAGES.GET_BY_ID_SUCCESS_MESSAGE,
    );
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a product' })
  @ApiParam({ name: 'id', description: 'Product ID' })
  @ApiResponse({
    status: 200,
    description: 'Product updated successfully',
    type: ApiResponseDto<ProductResponseDto>,
  })
  @ApiResponse({
    status: 404,
    description: 'Product not found',
    type: ErrorResponseDto,
  })
  async update(
    @Param('id') id: string,
    @Body() updateProductDto: UpdateProductDto,
  ): Promise<any> {
    const product = await this.productsService.update(id, updateProductDto);
    return this.responseService.createResponse(
      product,
      PRODUCT_MESSAGES.UPDATE_SUCCESS_MESSAGE,
    );
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a product' })
  @ApiParam({ name: 'id', description: 'Product ID' })
  @ApiResponse({ status: 204, description: 'Product deleted successfully' })
  @ApiResponse({ status: 404, description: 'Product not found' })
  async remove(@Param('id') id: string): Promise<void> {
    return this.productsService.remove(id);
  }
}

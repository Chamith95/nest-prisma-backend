import { Test, TestingModule } from '@nestjs/testing';
import { ProductsController } from './products.controller';
import { ProductsService } from './product.service';
import {
  CreateProductDto,
  UpdateProductDto,
  ProductResponseDto,
} from './dtos/product.dto';

describe('ProductsController', () => {
  let controller: ProductsController;

  const mockProductsService = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
    searchProducts: jest.fn(),
    findByCategory: jest.fn(),
  };

  const mockProduct: ProductResponseDto = {
    id: '1',
    name: 'Test Product',
    description: 'Test Description',
    price: { d: [1000], e: 1, s: 1 } as any,
    sku: 'TEST-001',
    category: 'Electronics',
    brand: 'Test Brand',
    stock: 10,
    isActive: true,
    images: ['image1.jpg'],
    tags: ['test', 'electronics'],
    weight: { d: [500], e: 0, s: 1 } as any,
    dimensions: '10x5x2',
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProductsController],
      providers: [
        {
          provide: ProductsService,
          useValue: mockProductsService,
        },
      ],
    }).compile();

    controller = module.get<ProductsController>(ProductsController);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should create a product', async () => {
      const createProductDto: CreateProductDto = {
        name: 'Test Product',
        description: 'Test Description',
        price: 10.99,
        sku: 'TEST-001',
        category: 'Electronics',
        brand: 'Test Brand',
        stock: 10,
        isActive: true,
        images: ['image1.jpg'],
        tags: ['test', 'electronics'],
        weight: 0.5,
        dimensions: '10x5x2',
      };

      mockProductsService.create.mockResolvedValue(mockProduct);

      const result = await controller.create(createProductDto);

      expect(mockProductsService.create).toHaveBeenCalledWith(createProductDto);
      expect(result).toEqual(mockProduct);
    });
  });

  describe('findAll', () => {
    it('should return an array of products', async () => {
      const products = [mockProduct];
      mockProductsService.findAll.mockResolvedValue(products);

      const result = await controller.findAll();

      expect(mockProductsService.findAll).toHaveBeenCalled();
      expect(result).toEqual(products);
    });
  });

  describe('findOne', () => {
    it('should return a single product', async () => {
      const productId = '1';
      mockProductsService.findOne.mockResolvedValue(mockProduct);

      const result = await controller.findOne(productId);

      expect(mockProductsService.findOne).toHaveBeenCalledWith(productId);
      expect(result).toEqual(mockProduct);
    });
  });

  describe('update', () => {
    it('should update a product', async () => {
      const productId = '1';
      const updateProductDto: UpdateProductDto = {
        name: 'Updated Product',
        price: 15.99,
      };

      const updatedProduct = { ...mockProduct, ...updateProductDto };
      mockProductsService.update.mockResolvedValue(updatedProduct);

      const result = await controller.update(productId, updateProductDto);

      expect(mockProductsService.update).toHaveBeenCalledWith(
        productId,
        updateProductDto,
      );
      expect(result).toEqual(updatedProduct);
    });
  });

  describe('remove', () => {
    it('should remove a product', async () => {
      const productId = '1';
      mockProductsService.remove.mockResolvedValue(undefined);

      const result = await controller.remove(productId);

      expect(mockProductsService.remove).toHaveBeenCalledWith(productId);
      expect(result).toBeUndefined();
    });
  });

  describe('searchProducts', () => {
    it('should search products by query', async () => {
      const query = 'test';
      const products = [mockProduct];
      mockProductsService.searchProducts.mockResolvedValue(products);

      const result = await controller.searchProducts(query);

      expect(mockProductsService.searchProducts).toHaveBeenCalledWith(query);
      expect(result).toEqual(products);
    });
  });

  describe('findByCategory', () => {
    it('should find products by category', async () => {
      const category = 'Electronics';
      const products = [mockProduct];
      mockProductsService.findByCategory.mockResolvedValue(products);

      const result = await controller.findByCategory(category);

      expect(mockProductsService.findByCategory).toHaveBeenCalledWith(category);
      expect(result).toEqual(products);
    });
  });
});

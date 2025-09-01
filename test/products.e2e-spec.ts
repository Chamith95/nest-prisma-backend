import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../src/app.module';
import { PrismaService } from '../prisma/prisma.service';

describe('Products (e2e)', () => {
  let app: INestApplication;
  let prismaService: PrismaService;

  const testProduct = {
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

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    prismaService = moduleFixture.get<PrismaService>(PrismaService);
    await app.init();
  });

  afterAll(async () => {
    // Clean up test data
    await prismaService.product.deleteMany({
      where: {
        sku: {
          in: ['TEST-001', 'TEST-002', 'TEST-003'],
        },
      },
    });
    await app.close();
  });

  describe('/products (POST)', () => {
    it('should create a product', () => {
      return request(app.getHttpServer())
        .post('/products')
        .send(testProduct)
        .expect(201)
        .expect((res) => {
          expect(res.body).toHaveProperty('id');
          expect(res.body.name).toBe(testProduct.name);
          expect(res.body.sku).toBe(testProduct.sku);
        });
    });

    it('should return 400 for invalid data', () => {
      const invalidProduct = {
        name: '', // Invalid: empty name
        price: -10, // Invalid: negative price
      };

      return request(app.getHttpServer())
        .post('/products')
        .send(invalidProduct)
        .expect(400);
    });
  });

  describe('/products (GET)', () => {
    it('should return all products', () => {
      return request(app.getHttpServer())
        .get('/products')
        .expect(200)
        .expect((res) => {
          expect(Array.isArray(res.body)).toBe(true);
        });
    });
  });

  describe('/products/:id (GET)', () => {
    let productId: string;

    beforeAll(async () => {
      // Create a test product to get its ID
      const product = await prismaService.product.create({
        data: testProduct,
      });
      productId = product.id;
    });

    it('should return a product by id', () => {
      return request(app.getHttpServer())
        .get(`/products/${productId}`)
        .expect(200)
        .expect((res) => {
          expect(res.body.id).toBe(productId);
          expect(res.body.name).toBe(testProduct.name);
        });
    });

    it('should return 404 for non-existent product', () => {
      return request(app.getHttpServer())
        .get('/products/non-existent-id')
        .expect(404);
    });
  });

  describe('/products/search (GET)', () => {
    beforeAll(async () => {
      // Create additional test products for search
      await prismaService.product.createMany({
        data: [
          {
            ...testProduct,
            sku: 'TEST-002',
            name: 'Searchable Product',
            category: 'Books',
          },
          {
            ...testProduct,
            sku: 'TEST-003',
            name: 'Another Product',
            category: 'Electronics',
          },
        ],
      });
    });

    it('should search products by query', () => {
      return request(app.getHttpServer())
        .get('/products/search?q=Searchable')
        .expect(200)
        .expect((res) => {
          expect(Array.isArray(res.body)).toBe(true);
          expect(res.body.length).toBeGreaterThan(0);
          expect(
            (res.body as any[]).some((p) => p.name.includes('Searchable')),
          ).toBe(true);
        });
    });

    it('should return empty array for no matches', () => {
      return request(app.getHttpServer())
        .get('/products/search?q=NonExistentProduct')
        .expect(200)
        .expect((res) => {
          expect(Array.isArray(res.body)).toBe(true);
          expect(res.body.length).toBe(0);
        });
    });
  });

  describe('/products/category/:category (GET)', () => {
    it('should return products by category', () => {
      return request(app.getHttpServer())
        .get('/products/category/Electronics')
        .expect(200)
        .expect((res) => {
          expect(Array.isArray(res.body)).toBe(true);
          expect(res.body.every((p: any) => p.category === 'Electronics')).toBe(
            true,
          );
        });
    });

    it('should return empty array for non-existent category', () => {
      return request(app.getHttpServer())
        .get('/products/category/NonExistentCategory')
        .expect(200)
        .expect((res) => {
          expect(Array.isArray(res.body)).toBe(true);
          expect(res.body.length).toBe(0);
        });
    });
  });

  describe('/products/:id (PATCH)', () => {
    let productId: string;

    beforeAll(async () => {
      // Create a test product to update
      const product = await prismaService.product.create({
        data: testProduct,
      });
      productId = product.id;
    });

    it('should update a product', () => {
      const updateData = {
        name: 'Updated Product Name',
        price: 15.99,
      };

      return request(app.getHttpServer())
        .patch(`/products/${productId}`)
        .send(updateData)
        .expect(200)
        .expect((res) => {
          expect(res.body.id).toBe(productId);
          expect(res.body.name).toBe(updateData.name);
          expect(res.body.price).toBe(updateData.price);
        });
    });

    it('should return 404 for non-existent product', () => {
      return request(app.getHttpServer())
        .patch('/products/non-existent-id')
        .send({ name: 'Updated Name' })
        .expect(404);
    });
  });

  describe('/products/:id (DELETE)', () => {
    let productId: string;

    beforeAll(async () => {
      // Create a test product to delete
      const product = await prismaService.product.create({
        data: testProduct,
      });
      productId = product.id;
    });

    it('should delete a product', () => {
      return request(app.getHttpServer())
        .delete(`/products/${productId}`)
        .expect(204);
    });

    it('should return 404 for non-existent product', () => {
      return request(app.getHttpServer())
        .delete('/products/non-existent-id')
        .expect(404);
    });
  });
});

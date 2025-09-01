# Testing Guide

This document provides information about the testing setup and how to run tests in this NestJS application.

## Test Structure

The application includes three types of tests:

1. **Unit Tests** - Test individual components in isolation
2. **Integration Tests** - Test component interactions
3. **End-to-End (E2E) Tests** - Test the entire application flow

## Test Files

### Unit Tests
- `src/modules/products/products.controller.spec.ts` - Controller unit tests
- `src/modules/products/product.service.spec.ts` - Service unit tests

### E2E Tests
- `test/app.e2e-spec.ts` - Basic application endpoints
- `test/products.e2e-spec.ts` - Products API endpoints

## Running Tests

### Unit Tests
```bash
# Run all unit tests
npm run test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:cov

# Run tests in debug mode
npm run test:debug
```

### E2E Tests
```bash
# Run all e2e tests
npm run test:e2e

# Run e2e tests in watch mode
npm run test:e2e:watch
```

### All Tests
```bash
# Run both unit and e2e tests
npm run test:all
```

## Test Coverage

The application is configured to generate test coverage reports. After running `npm run test:cov`, you can find the coverage report in the `coverage/` directory.

## Test Configuration

### Jest Configuration
- Unit tests: `jest.config.js` (root level)
- E2E tests: `test/jest-e2e.json`

### Test Setup
- E2E tests use `test/jest-e2e.setup.ts` for global configuration
- Database cleanup is handled automatically in e2e tests

## Writing Tests

### Unit Test Example
```typescript
describe('ProductsController', () => {
  let controller: ProductsController;
  let service: ProductsService;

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
    service = module.get<ProductsService>(ProductsService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
```

### E2E Test Example
```typescript
describe('Products (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('/products (GET)', () => {
    return request(app.getHttpServer())
      .get('/products')
      .expect(200);
  });
});
```

## Best Practices

1. **Mock External Dependencies** - Use mocks for database calls and external services
2. **Test Edge Cases** - Include tests for error conditions and edge cases
3. **Clean Test Data** - Always clean up test data after tests
4. **Descriptive Test Names** - Use clear, descriptive names for test cases
5. **Arrange-Act-Assert** - Structure tests with clear arrange, act, and assert sections

## Database Testing

For E2E tests that require database access:
- Tests create their own test data
- Test data is cleaned up after each test suite
- Use unique identifiers (like SKUs) to avoid conflicts

## Continuous Integration

The test suite is designed to run in CI/CD pipelines:
- All tests must pass before deployment
- Coverage reports are generated
- E2E tests run against a test database

## Troubleshooting

### Common Issues

1. **Database Connection Errors**
   - Ensure the database is running
   - Check environment variables
   - Verify Prisma client is generated

2. **Test Timeout Errors**
   - Increase timeout in `jest-e2e.setup.ts`
   - Check for hanging database connections

3. **Import Errors**
   - Verify TypeScript paths are correct
   - Check module resolution in test configs

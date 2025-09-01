# Prisma Schema Documentation

## Overview
This project uses Prisma as the ORM with a modular schema approach. The main schema file imports separate schema files for different domains.

## Schema Structure

### Main Schema (`schema.prisma`)
- Contains generator and datasource configuration
- Imports domain-specific schema files

### Product Schema (`models/product.prisma`)
Contains all product-related models:

#### Product Model
- **id**: Unique identifier (CUID)
- **name**: Product name
- **description**: Optional product description
- **price**: Decimal price with 2 decimal places
- **sku**: Unique stock keeping unit
- **category**: Product category
- **brand**: Optional brand name
- **stock**: Available stock quantity
- **isActive**: Product availability status
- **images**: Array of image URLs
- **tags**: Array of product tags
- **weight**: Optional weight in kg
- **dimensions**: Optional dimensions (LxWxH format)
- **createdAt**: Creation timestamp
- **updatedAt**: Last update timestamp

#### Review Model
- **id**: Unique identifier
- **productId**: Reference to product
- **userId**: Reference to user
- **rating**: 1-5 star rating
- **comment**: Optional review comment
- **createdAt**: Review creation timestamp
- **updatedAt**: Last update timestamp

#### OrderItem Model
- **id**: Unique identifier
- **productId**: Reference to product
- **orderId**: Reference to order
- **quantity**: Ordered quantity
- **price**: Price at time of order

## Database Commands

### Generate Prisma Client
```bash
npm run db:generate
```

### Push Schema to Database
```bash
npm run db:push
```

### Create Migration
```bash
npm run db:migrate
```

### Seed Database
```bash
npm run db:seed
```

## Usage Examples

### Creating a Product
```typescript
const product = await prisma.product.create({
  data: {
    name: 'Sample Product',
    description: 'Product description',
    price: 29.99,
    sku: 'SP-001',
    category: 'Electronics',
    stock: 100,
    images: ['image1.jpg', 'image2.jpg'],
    tags: ['new', 'featured']
  }
});
```

### Querying Products with Reviews
```typescript
const productsWithReviews = await prisma.product.findMany({
  include: {
    reviews: true
  }
});
```

### Finding Products by Category
```typescript
const electronicsProducts = await prisma.product.findMany({
  where: {
    category: 'Electronics',
    isActive: true
  }
});
```

## Notes
- The schema uses PostgreSQL-specific data types
- Decimal fields are used for precise financial calculations
- Array fields (images, tags) are supported by PostgreSQL
- Proper indexing is applied for performance
- Cascade deletion is configured for reviews when products are deleted

/* eslint-disable @typescript-eslint/no-misused-promises */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Create sample products
  const product1 = await prisma.product.create({
    data: {
      name: 'Wireless Bluetooth Headphones',
      description: 'High-quality wireless headphones with noise cancellation',
      price: 99.99,
      sku: 'WH-001',
      category: 'Electronics',
      brand: 'AudioTech',
      stock: 50,
      images: [
        'https://example.com/headphones-1.jpg',
        'https://example.com/headphones-2.jpg',
      ],
      tags: ['wireless', 'bluetooth', 'noise-cancellation', 'audio'],
      weight: 0.25,
      dimensions: '18x8x4',
    },
  });

  const product2 = await prisma.product.create({
    data: {
      name: 'Smart Fitness Watch',
      description: 'Advanced fitness tracking with heart rate monitor',
      price: 199.99,
      sku: 'FW-002',
      category: 'Wearables',
      brand: 'FitTech',
      stock: 30,
      images: [
        'https://example.com/watch-1.jpg',
        'https://example.com/watch-2.jpg',
      ],
      tags: ['fitness', 'smartwatch', 'heart-rate', 'tracking'],
      weight: 0.05,
      dimensions: '4x4x1',
    },
  });

  // Create sample reviews
  await prisma.review.create({
    data: {
      productId: product1.id,
      userId: 'user-123',
      rating: 5,
      comment: 'Excellent sound quality and very comfortable!',
    },
  });

  await prisma.review.create({
    data: {
      productId: product1.id,
      userId: 'user-456',
      rating: 4,
      comment: 'Great headphones, battery life could be better.',
    },
  });

  await prisma.review.create({
    data: {
      productId: product2.id,
      userId: 'user-789',
      rating: 5,
      comment: 'Perfect for tracking my workouts!',
    },
  });

  console.log('Seed data created successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

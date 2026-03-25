const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  await prisma.product.deleteMany();
  const products = [
    { name: 'MacBook Pro M2', sku: 'LAP-MBP-01', quantity: 24 },
    { name: 'Ergonomic Office Chair', sku: 'FUR-CHR-08', quantity: 15 },
    { name: 'Wireless Keyboard', sku: 'ELEC-KEY-03', quantity: 45 },
    { name: 'Standing Desk', sku: 'FUR-DSK-02', quantity: 8 },
    { name: 'Noise Cancelling Headphones', sku: 'ELEC-HDP-09', quantity: 3 }
  ];

  for (const p of products) {
    await prisma.product.create({ data: p });
  }
  console.log('Seeded database seamlessly.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
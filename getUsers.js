const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
prisma.staff.findMany().then(s => console.log(s)).catch(console.error).finally(() => prisma.$disconnect());

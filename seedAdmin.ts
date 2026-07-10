import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding data...')
  
  // Seed admin
  const admin = await prisma.staff.upsert({
    where: { username: 'admin' },
    update: {},
    create: {
      username: 'admin',
      password: '123', // In a real app we'd hash this, but we'll keep it simple for MVP
      name: 'Yönetici',
      role: 'ADMIN'
    }
  })
  console.log('Admin seeded:', admin)

  // Seed couriers
  const ahmet = await prisma.staff.upsert({
    where: { username: 'ahmet' },
    update: {},
    create: {
      username: 'ahmet',
      password: '123',
      name: 'Ahmet',
      role: 'COURIER'
    }
  })
  console.log('Ahmet seeded:', ahmet)

  const mehmet = await prisma.staff.upsert({
    where: { username: 'mehmet' },
    update: {},
    create: {
      username: 'mehmet',
      password: '123',
      name: 'Mehmet',
      role: 'COURIER'
    }
  })
  console.log('Mehmet seeded:', mehmet)
}

main()
  .catch(e => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

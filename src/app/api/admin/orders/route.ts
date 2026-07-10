import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const dateStr = searchParams.get('date')

    let whereClause = {}

    if (dateStr) {
      // Create a date range for the specified day
      const startDate = new Date(dateStr)
      startDate.setHours(0, 0, 0, 0)
      
      const endDate = new Date(dateStr)
      endDate.setHours(23, 59, 59, 999)

      whereClause = {
        createdAt: {
          gte: startDate,
          lte: endDate
        }
      }
    }

    const orders = await prisma.order.findMany({
      where: whereClause,
      include: {
        user: true,
        courier: true
      },
      orderBy: { createdAt: 'desc' }
    })

    return NextResponse.json(orders)
  } catch (error) {
    return NextResponse.json({ error: 'Sunucu hatası' }, { status: 500 })
  }
}

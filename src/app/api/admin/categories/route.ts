import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function GET() {
  try {
    const categories = await prisma.category.findMany({
      orderBy: { createdAt: 'desc' }
    })
    return NextResponse.json(categories)
  } catch (error) {
    return NextResponse.json({ error: 'Sunucu hatası' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const { name, type } = await request.json()

    if (!name || !type) {
      return NextResponse.json({ error: 'Eksik bilgi' }, { status: 400 })
    }

    const existing = await prisma.category.findUnique({
      where: { name }
    })

    if (existing) {
      return NextResponse.json({ error: 'Bu kategori zaten var' }, { status: 400 })
    }

    const category = await prisma.category.create({
      data: { name, type }
    })

    return NextResponse.json(category)
  } catch (error) {
    return NextResponse.json({ error: 'Sunucu hatası' }, { status: 500 })
  }
}

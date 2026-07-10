import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function GET() {
  try {
    const products = await prisma.product.findMany({
      include: {
        category: true
      },
      orderBy: { createdAt: 'desc' }
    })
    return NextResponse.json(products)
  } catch (error) {
    return NextResponse.json({ error: 'Sunucu hatası' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json()
    const { categoryId, name, description, price, imageUrl, options } = data

    if (!categoryId || !name || price === undefined) {
      return NextResponse.json({ error: 'Eksik bilgi' }, { status: 400 })
    }

    const product = await prisma.product.create({
      data: {
        categoryId,
        name,
        description,
        price: parseFloat(price),
        imageUrl,
        options: options ? JSON.stringify(options) : null
      }
    })

    return NextResponse.json(product)
  } catch (error) {
    return NextResponse.json({ error: 'Sunucu hatası' }, { status: 500 })
  }
}

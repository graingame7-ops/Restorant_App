import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function GET() {
  try {
    const couriers = await prisma.staff.findMany({
      where: { role: 'COURIER' },
      orderBy: { createdAt: 'desc' }
    })
    return NextResponse.json(couriers)
  } catch (error) {
    return NextResponse.json({ error: 'Sunucu hatası' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const { username, password, name } = await request.json()

    if (!username || !password || !name) {
      return NextResponse.json({ error: 'Eksik bilgi' }, { status: 400 })
    }

    const existing = await prisma.staff.findUnique({
      where: { username }
    })

    if (existing) {
      return NextResponse.json({ error: 'Bu kullanıcı adı zaten alınmış' }, { status: 400 })
    }

    const courier = await prisma.staff.create({
      data: {
        username,
        password,
        name,
        role: 'COURIER'
      }
    })

    return NextResponse.json(courier)
  } catch (error) {
    return NextResponse.json({ error: 'Sunucu hatası' }, { status: 500 })
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    
    if (!id) {
      return NextResponse.json({ error: 'Kurye ID gerekli' }, { status: 400 })
    }

    await prisma.staff.delete({
      where: { id }
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: 'Kurye silinemedi. Siparişleri olabilir.' }, { status: 500 })
  }
}

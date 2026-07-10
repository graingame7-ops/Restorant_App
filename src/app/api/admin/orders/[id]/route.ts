import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function PATCH(request: Request, context: any) {
  try {
    const { status, courierId } = await request.json()
    const params = await Promise.resolve(context.params)
    const id = params?.id

    if (!id) return NextResponse.json({ error: 'ID gerekli' }, { status: 400 })

    const order = await prisma.order.findUnique({ where: { id } })
    if (!order) return NextResponse.json({ error: 'Sipariş bulunamadı' }, { status: 404 })

    const updateData: any = {}
    if (status) updateData.status = status
    // courierId can be set to a string or null
    if (courierId !== undefined) updateData.courierId = courierId

    const updated = await prisma.order.update({
      where: { id },
      data: updateData,
      include: { courier: true }
    })

    return NextResponse.json(updated)
  } catch (error) {
    return NextResponse.json({ error: 'Sunucu hatası' }, { status: 500 })
  }
}

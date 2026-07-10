import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const phone = searchParams.get('phone');

    if (!phone) {
      return NextResponse.json({ error: 'Phone number is required' }, { status: 400 });
    }

    const user = await prisma.user.findUnique({
      where: { phone },
      include: {
        orders: {
          orderBy: { createdAt: 'desc' }
        }
      }
    });

    if (!user) {
      return NextResponse.json({ orders: [] });
    }

    return NextResponse.json({ orders: user.orders });
  } catch (error: any) {
    console.error("Fetch user orders error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

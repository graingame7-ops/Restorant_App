import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const phone = searchParams.get('phone');

    if (!phone) {
      return NextResponse.json({ error: 'Phone is required' }, { status: 400 });
    }

    const user = await prisma.user.findUnique({
      where: { phone },
      include: { addresses: true }
    });

    if (!user) {
      return NextResponse.json({ addresses: [] });
    }

    return NextResponse.json({ addresses: user.addresses });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { phone, fullName, title, district, neighborhood, street, buildingNo, floor, apartmentNo, fullAddress } = body;

    if (!phone) {
      return NextResponse.json({ error: 'Phone is required' }, { status: 400 });
    }

    // Upsert User
    let user = await prisma.user.findUnique({ where: { phone } });
    if (!user) {
      user = await prisma.user.create({
        data: { phone, fullName: fullName || 'Misafir' }
      });
    }

    // Create Address
    const address = await prisma.address.create({
      data: {
        userId: user.id,
        title,
        district,
        neighborhood,
        street,
        buildingNo,
        floor,
        apartmentNo,
        fullAddress,
        country: 'Türkiye',
        city: 'İstanbul'
      }
    });

    return NextResponse.json({ success: true, address });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Address ID is required' }, { status: 400 });
    }

    await prisma.address.delete({
      where: { id }
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

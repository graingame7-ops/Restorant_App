import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'
import { signToken } from '@/lib/auth'
import { cookies } from 'next/headers'

const prisma = new PrismaClient()

export async function POST(request: Request) {
  try {
    const { username, password } = await request.json()

    if (!username || !password) {
      return NextResponse.json({ error: 'Eksik bilgi' }, { status: 400 })
    }

    const staff = await prisma.staff.findUnique({
      where: { username }
    })

    if (!staff || staff.password !== password) {
      return NextResponse.json({ error: 'Geçersiz kullanıcı adı veya şifre' }, { status: 401 })
    }

    // Create token
    const token = await signToken({
      id: staff.id,
      username: staff.username,
      role: staff.role,
      name: staff.name
    })

    // Set cookie
    const cookieStore = await cookies()
    cookieStore.set('staff_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 // 1 day
    })

    return NextResponse.json({
      success: true,
      user: {
        id: staff.id,
        username: staff.username,
        role: staff.role,
        name: staff.name
      }
    })
  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json({ error: 'Sunucu hatası' }, { status: 500 })
  }
}

import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { fullName, phone, address, items, total, note } = body;

    if (!phone) {
      return NextResponse.json({ error: 'Telefon numarası zorunludur' }, { status: 400 });
    }

    if (!address) {
      return NextResponse.json({ error: 'Adres zorunludur' }, { status: 400 });
    }

    // Upsert User
    let user = await prisma.user.findUnique({ where: { phone } });
    if (!user) {
      user = await prisma.user.create({
        data: { phone, fullName: fullName || 'Misafir' }
      });
    }

    // Create Order
    const order = await prisma.order.create({
      data: {
        userId: user.id,
        total: total,
        items: items ? JSON.stringify(items) : '[]',
        address: address,
        note: note || '',
        status: 'PENDING'
      }
    });

    // Optional: Send Telegram notification
    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (botToken && chatId) {
      let message = `🔔 *YENİ SİPARİŞ!*\n`;
      message += `🆔 *Sipariş No:* \`${order.id.slice(-6)}\`\n\n`;
      message += `👤 *Müşteri Bilgileri*\n`;
      message += `İsim: ${fullName}\n`;
      message += `Telefon: ${phone}\n\n`;
      message += `📍 *Teslimat Adresi*\n${address}\n\n`;
      if (note) message += `📝 *Sipariş Notu*\n${note}\n\n`;
      message += `🛒 *Sipariş Detayı*\n`;
      
      items.forEach((item: any) => {
        message += `- ${item.quantity}x ${item.name} (₺${item.finalPrice * item.quantity})\n`;
        if (item.selectedWeight) {
          message += ` ↳ Gramaj: ${item.selectedWeight.label}\n`;
        }
        if (item.removedIngredients && item.removedIngredients.length > 0) {
          message += ` ↳ ❌ Çıkarılanlar: ${item.removedIngredients.join(', ')}\n`;
        }
      });
      
      message += `\n💰 *Toplam Tutar:* ₺${total}\n`;
      message += `💳 *Ödeme:* Kapıda Ödeme`;

      try {
        await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: chatId,
            text: message,
            parse_mode: 'Markdown'
          })
        });
      } catch (err) {
        console.error("Telegram notification error:", err);
      }
    }

    return NextResponse.json({ success: true, order });
  } catch (error: any) {
    console.error("Order creation error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

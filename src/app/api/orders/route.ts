import { NextRequest, NextResponse } from 'next/server'
import { createOrder } from '@/lib/supabase'
import { sendTelegramNotification } from '@/lib/telegram'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const { product_id, product_name, customer_name, customer_phone, customer_city, customer_address, quantity, size, total_price, notes } = body

    if (!product_name || !customer_name || !customer_phone || !customer_city || !customer_address || !size) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const order = await createOrder({
      product_id: product_id || '',
      product_name,
      customer_name,
      customer_phone,
      customer_city,
      customer_address,
      quantity: quantity || 1,
      size,
      total_price: total_price || 0,
      status: 'pending',
      notes: notes || '',
    })

    // Send Telegram notification
    await sendTelegramNotification(order)

    return NextResponse.json({ success: true, order })
  } catch (error) {
    console.error('Order creation error:', error)
    return NextResponse.json(
      { error: 'Failed to create order' },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({ message: 'LMAJHOL Orders API' })
}

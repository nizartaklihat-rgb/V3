import { Order } from './supabase'

export async function sendTelegramNotification(order: Order) {
  const botToken = process.env.TELEGRAM_BOT_TOKEN
  const chatId = process.env.TELEGRAM_CHAT_ID

  if (!botToken || !chatId) {
    console.warn('Telegram not configured - skipping notification')
    return
  }

  const message = `
🆕 *NEW ORDER - LMAJHOL*

👤 *Customer:* ${order.customer_name}
📱 *Phone:* ${order.customer_phone}
🏙️ *City:* ${order.customer_city}
📍 *Address:* ${order.customer_address}

👕 *Product:* ${order.product_name}
📏 *Size:* ${order.size}
📦 *Quantity:* ${order.quantity}
💰 *Total:* ${order.total_price} MAD

${order.notes ? `📝 *Notes:* ${order.notes}` : ''}

⏰ *Time:* ${new Date().toLocaleString('fr-FR', { timeZone: 'Africa/Casablanca' })}

#order #lmajhol
  `.trim()

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${botToken}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: message,
          parse_mode: 'Markdown',
        }),
      }
    )

    if (!response.ok) {
      const error = await response.text()
      console.error('Telegram send failed:', error)
    }
  } catch (error) {
    console.error('Telegram notification error:', error)
  }
}

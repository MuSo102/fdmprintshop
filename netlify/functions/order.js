// netlify/functions/order.js
export default async (req) => {
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405 });
  }

  const order = await req.json();
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return new Response(JSON.stringify({ error: "Bot not configured" }), { status: 500 });
  }

  const text = `Новый заказ №${order.n}\n${order.items}\nИтого: ${order.sum} ₽\nИмя: ${order.name}\nТелефон: ${order.phone}\nДоставка: ${order.ship}\nАдрес: ${order.address || "—"}`;

  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text })
  });

  const data = await res.json();
  if (!data.ok) {
    return new Response(JSON.stringify({ error: data.description }), { status: 500 });
  }

  return new Response(JSON.stringify({ ok: true }), { status: 200 });
};
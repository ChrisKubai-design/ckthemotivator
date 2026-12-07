// Vercel serverless function: POST /api/checkout
// Prices live HERE (the browser is never trusted). Keep in sync with index.html.
const PRODUCTS = {
  ebook:     { name: 'Beyond a University Degree (eBook)',   price: 500,  physical: false },
  paperback: { name: 'Beyond a University Degree (Paperback)', price: 1000, physical: true }
};
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  try {
    const { items = [], customer = {} } = req.body || {};
    let amount = 0; const lines = [];
    for (const it of items) {
      const p = PRODUCTS[it.id], q = Math.min(Math.max(parseInt(it.qty, 10) || 0, 0), 20);
      if (!p || !q) continue;
      amount += p.price * q; lines.push({ id: it.id, qty: q });
    }
    if (!amount || !/^\S+@\S+\.\S+$/.test(customer.email || '')) return res.status(400).json({ error: 'Invalid order' });
    const r = await fetch('https://api.paystack.co/transaction/initialize', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + process.env.PAYSTACK_SECRET_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: customer.email, amount: amount * 100, currency: 'KES',   // Paystack uses the lowest unit (cents)
        metadata: { items: lines, name: customer.name, phone: customer.phone, address: customer.address || '' }
      })
    });
    const d = await r.json();
    if (!d.status) return res.status(502).json({ error: d.message || 'Paystack error' });
    res.json({ access_code: d.data.access_code, reference: d.data.reference });
  } catch (e) { res.status(500).json({ error: 'Server error' }); }
};

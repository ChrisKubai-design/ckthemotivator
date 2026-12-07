// Vercel serverless function: GET /api/verify?reference=...
// Confirms the payment with Paystack before releasing the eBook link.
module.exports = async (req, res) => {
  const ref = String(req.query.reference || '');
  if (!/^[\w.-]{5,100}$/.test(ref)) return res.status(400).json({ ok: false });
  try {
    const r = await fetch('https://api.paystack.co/transaction/verify/' + encodeURIComponent(ref), {
      headers: { Authorization: 'Bearer ' + process.env.PAYSTACK_SECRET_KEY }
    });
    const d = await r.json();
    if (!d.status || d.data.status !== 'success') return res.json({ ok: false });
    const items = (d.data.metadata && d.data.metadata.items) || [];
    const hasEbook = items.some(i => i.id === 'ebook'), physical = items.some(i => i.id === 'paperback');
    // EBOOK_URL = a private download link you control (e.g. a Vercel Blob / Google Drive / S3 link)
    res.json({ ok: true, physical, ebookUrl: hasEbook ? process.env.EBOOK_URL : null });
  } catch (e) { res.status(500).json({ ok: false }); }
};

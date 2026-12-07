ckthemotivator.com - setup (about 20 minutes)
1. Create a free account at vercel.com and a free Paystack account (paystack.com/ke). Finish Paystack's business verification.
2. Upload this folder to GitHub, then "Import Project" in Vercel (or run: npx vercel).
3. In Vercel > Settings > Environment Variables add:
   PAYSTACK_SECRET_KEY = your sk_live_... key (sk_test_... first, to try it)
   EBOOK_URL = private link to your EPUB file
4. Vercel > Settings > Domains: add ckthemotivator.com and follow the DNS steps at your registrar.
5. Edit index.html: your WhatsApp number, email and social links; eBook and paperback prices (here AND in api/checkout.js). New pages: events.html (set WhatsApp/email in its script) and news.html (copy a post block to add posts).
6. In Paystack > Settings > API Keys & Webhooks, add https://ckthemotivator.com/api (optional) and turn on M-Pesa under Payment Channels.
7. Test with test keys, then switch to live keys. Never put the secret key in index.html.

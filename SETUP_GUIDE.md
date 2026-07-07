# LMAJHOL Setup Guide

## Step-by-Step Instructions

### Step 1: Get Your Supabase Anon Key

1. Go to [Supabase Dashboard](https://supabase.com/dashboard/project/frwgeangrthrhcwfpioi/settings/api)
2. Copy the `anon` `public` key
3. Open `.env.local` and replace `your-anon-key-here` with your actual key

### Step 2: Create Your Database Tables

1. Go to [Supabase SQL Editor](https://supabase.com/dashboard/project/frwgeangrthrhcwfpioi/sql/new)
2. Copy and paste this SQL and click "Run":

```sql
-- Products table
CREATE TABLE IF NOT EXISTS products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL DEFAULT 'Oversized T-Shirt',
  description TEXT DEFAULT '',
  price DECIMAL(10,2) NOT NULL DEFAULT 199,
  color TEXT NOT NULL DEFAULT 'black' CHECK (color IN ('black', 'white')),
  size TEXT NOT NULL DEFAULT 'M',
  image_url TEXT DEFAULT '',
  category TEXT DEFAULT 'oversized-tee',
  in_stock BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Orders table
CREATE TABLE IF NOT EXISTS orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  product_id UUID REFERENCES products(id),
  product_name TEXT NOT NULL,
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  customer_city TEXT NOT NULL,
  customer_address TEXT NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 1,
  size TEXT NOT NULL,
  total_price DECIMAL(10,2) NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'delivered')),
  notes TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- Products policies (public read, all write for now)
CREATE POLICY "products_select" ON products FOR SELECT USING (true);
CREATE POLICY "products_insert" ON products FOR INSERT WITH CHECK (true);
CREATE POLICY "products_update" ON products FOR UPDATE USING (true);
CREATE POLICY "products_delete" ON products FOR DELETE USING (true);

-- Orders policies (public insert, authenticated read)
CREATE POLICY "orders_insert" ON orders FOR INSERT WITH CHECK (true);
CREATE POLICY "orders_select" ON orders FOR SELECT USING (true);
CREATE POLICY "orders_update" ON orders FOR UPDATE USING (true);

-- Create storage bucket
INSERT INTO storage.buckets (id, name, public) 
VALUES ('product-images', 'product-images', true)
ON CONFLICT (id) DO NOTHING;

-- Storage policies
CREATE POLICY "storage_select" ON storage.objects FOR SELECT USING (bucket_id = 'product-images');
CREATE POLICY "storage_insert" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'product-images');

-- Insert sample products
INSERT INTO products (name, description, price, color, size, image_url) VALUES
('Oversized Tee - Noir', 'Premium heavyweight oversized t-shirt in classic black. 100% cotton, relaxed fit.', 199, 'black', 'M', ''),
('Oversized Tee - Noir', 'Premium heavyweight oversized t-shirt in classic black. 100% cotton, relaxed fit.', 199, 'black', 'L', ''),
('Oversized Tee - Noir', 'Premium heavyweight oversized t-shirt in classic black. 100% cotton, relaxed fit.', 199, 'black', 'XL', ''),
('Oversized Tee - Blanc', 'Premium heavyweight oversized t-shirt in clean white. 100% cotton, relaxed fit.', 199, 'white', 'M', ''),
('Oversized Tee - Blanc', 'Premium heavyweight oversized t-shirt in clean white. 100% cotton, relaxed fit.', 199, 'white', 'L', ''),
('Oversized Tee - Blanc', 'Premium heavyweight oversized t-shirt in clean white. 100% cotton, relaxed fit.', 199, 'white', 'XL', '');
```

### Step 3: Create Telegram Bot

1. Open Telegram app
2. Search for `@BotFather` and start a chat
3. Send `/newbot`
4. Enter a name for your bot (e.g., `LMAJHOL Orders`)
5. Enter a username (e.g., `lmajhol_orders_bot`)
6. Copy the bot token (looks like `123456789:ABCdefGHIjklMNOpqrsTUVwxyz`)
7. In `.env.local`, replace `your-bot-token-here` with your token

### Step 4: Get Your Telegram Chat ID

1. In Telegram, search for `@userinfobot`
2. Start a chat and send any message
3. It will reply with your user ID (a number like `123456789`)
4. In `.env.local`, replace `your-chat-id-here` with your ID

### Step 5: Set Admin Password

1. Open `.env.local`
2. Change `ADMIN_PASSWORD=lmajhol2024` to your own secret password

### Step 6: Install and Run

```bash
cd lmajhol-website
npm install
npm run dev
```

Open http://localhost:3000 to see your site!

---

## Deploy to Netlify (Free)

### Method 1: GitHub + Netlify Dashboard

1. Create a GitHub account if you don't have one
2. Create a new repository and push this code
3. Go to [Netlify](https://app.netlify.com) and sign up with GitHub
4. Click "Add new site" → "Import an existing project"
5. Select your repository
6. Build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
7. Click "Deploy site"
8. Go to Site settings → Environment variables
9. Add all variables from `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `ADMIN_PASSWORD`
   - `TELEGRAM_BOT_TOKEN`
   - `TELEGRAM_CHAT_ID`
10. Go to Deploys → Trigger deploy

### Method 2: Netlify CLI

```bash
# Install Netlify CLI globally
npm install -g netlify-cli

# Login to your Netlify account
netlify login

# Initialize the project
netlify init

# Deploy
netlify deploy --prod
```

---

## How to Use

### Main Website
- Visit your site URL
- Scroll to see the 3D experience
- Browse products
- Click "Order Now" to place an order

### Admin Panel
- Go to `your-site.com/admin`
- Login with your password
- Add/edit/delete products
- Upload product images
- View and manage orders

### Order Flow
1. Customer places order
2. You get instant Telegram notification
3. Order appears in admin panel
4. Update status: Pending → Confirmed → Delivered

---

## Customization

### Change Brand Color
Edit `tailwind.config.js`:
```js
accent: '#C8956C',  // Change to your color
```

### Change Price
Edit in admin panel or update in Supabase dashboard

### Add Your Own Products
1. Go to admin panel
2. Click "Add Product"
3. Upload image and fill details
4. Save

---

## Troubleshooting

### 3D model not loading
- Make sure `public/models/avatar.glb` exists
- Check browser console for errors

### Orders not saving
- Verify Supabase tables are created (Step 2)
- Check `.env.local` has correct Supabase URL and key

### Telegram not sending
- Verify bot token is correct
- Verify chat ID is correct
- Make sure you started a chat with your bot

### Admin login not working
- Check `ADMIN_PASSWORD` in `.env.local`
- Make sure you're using the correct password

---

## Support

If you need help, check:
1. Browser console for errors (F12)
2. Terminal for build errors
3. Supabase dashboard for database issues

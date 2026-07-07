# LMAJHOL - Premium Oversized Tees

A modern, 3D e-commerce website for LMAJHOL clothing brand from Casablanca, Morocco.

## Features

- 🎨 **Cinematic 3D Experience** - Your personal 3D avatar with scroll-driven animations
- 🛍️ **Product Catalog** - Black & white oversized t-shirts with filtering
- 📦 **Order System** - Pay on delivery with customer info collection
- 📱 **Telegram Notifications** - Instant order alerts to your Telegram
- 🔐 **Admin Panel** - Private dashboard to manage products & orders
- 📸 **Image Upload** - Upload product images via Supabase Storage
- 📱 **Responsive** - Works perfectly on mobile & desktop

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Environment
```bash
cp .env.example .env.local
```

Edit `.env.local` with your actual values:

- **NEXT_PUBLIC_SUPABASE_URL**: `https://frwgeangrthrhcwfpioi.supabase.co` (already set)
- **NEXT_PUBLIC_SUPABASE_ANON_KEY**: Get from Supabase Dashboard → Settings → API
- **ADMIN_PASSWORD**: Your secret admin password
- **TELEGRAM_BOT_TOKEN**: Get from @BotFather on Telegram
- **TELEGRAM_CHAT_ID**: Your Telegram user ID (get from @userinfobot)

### 3. Setup Supabase Database

1. Go to [Supabase SQL Editor](https://supabase.com/dashboard/project/frwgeangrthrhcwfpioi/sql)
2. Copy and run the SQL from `src/lib/supabase.ts` (the commented section at the bottom)

This creates:
- `products` table
- `orders` table
- Storage bucket for images
- Security policies

### 4. Setup Telegram Bot

1. Open Telegram → Search for `@BotFather`
2. Send `/newbot` and follow the instructions
3. Copy the bot token
4. Search for `@userinfobot` to get your chat ID
5. Add both to `.env.local`

### 5. Run Development Server
```bash
npm run dev
```

- **Main Site**: http://localhost:3000
- **Admin Panel**: http://localhost:3000/admin

## Deploy to Netlify

### Option 1: GitHub + Netlify (Recommended)

1. Push this project to GitHub
2. Go to [Netlify](https://app.netlify.com)
3. Click "New site from Git"
4. Select your repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
6. Add environment variables in Netlify dashboard
7. Install the Next.js plugin when prompted

### Option 2: Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Initialize and deploy
netlify init
netlify deploy --prod
```

## Admin Panel

Access: `/admin`

Default password: Set in `.env.local` → `ADMIN_PASSWORD`

### Features:
- View all products
- Add/edit/delete products
- Upload product images
- View all orders
- Update order status (pending → confirmed → delivered)

## Order Flow

1. Customer browses products
2. Clicks "Order Now"
3. Fills in: name, phone, city, address, size, quantity
4. Submits order
5. Order saved to Supabase
6. You get instant Telegram notification
7. Manage orders from admin panel

## Customization

### Add Products
1. Go to `/admin`
2. Login with your password
3. Click "Add Product"
4. Fill in details and upload image
5. Save

### Change Colors
Edit `tailwind.config.js`:
```js
colors: {
  brand: {
    accent: '#C8956C',  // Change this to your brand color
  }
}
```

### Change 3D Model
Replace `public/models/avatar.glb` with your own GLB file.

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **3D**: Three.js, React Three Fiber, Drei
- **Styling**: Tailwind CSS
- **Animation**: Framer Motion, GSAP
- **Backend**: Supabase (Database + Storage)
- **Notifications**: Telegram Bot API
- **Hosting**: Netlify

## File Structure

```
src/
├── app/
│   ├── page.tsx          # Main landing page
│   ├── layout.tsx        # Root layout
│   ├── globals.css       # Global styles
│   ├── admin/
│   │   ├── page.tsx      # Admin dashboard
│   │   └── login/page.tsx # Admin login
│   └── api/
│       ├── orders/       # Order API
│       └── admin/        # Admin API routes
├── components/
│   ├── Scene3D.tsx       # 3D cinematic experience
│   ├── Hero.tsx          # Hero section
│   ├── ProductSection.tsx # Product grid
│   ├── OrderModal.tsx    # Order form modal
│   ├── About.tsx         # About section
│   ├── Contact.tsx       # Contact section
│   ├── Navbar.tsx        # Navigation
│   └── Footer.tsx        # Footer
└── lib/
    ├── supabase.ts       # Database utilities
    └── telegram.ts       # Telegram notifications
```

## Support

For issues or questions, contact the developer.

---

Built with ❤️ for LMAJHOL, Casablanca

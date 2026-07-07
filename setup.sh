#!/bin/bash

echo "╔════════════════════════════════════════════════════════════╗"
echo "║          LMAJHOL Website Setup Script                    ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

echo -e "${YELLOW}Step 1: Installing dependencies...${NC}"
npm install

echo ""
echo -e "${YELLOW}Step 2: Creating environment file...${NC}"

if [ ! -f .env.local ]; then
  cp .env.example .env.local
  echo -e "${GREEN}Created .env.local from .env.example${NC}"
  echo ""
  echo "⚠️  IMPORTANT: Edit .env.local with your actual values:"
  echo "   - NEXT_PUBLIC_SUPABASE_ANON_KEY (from Supabase dashboard)"
  echo "   - ADMIN_PASSWORD (your secret admin password)"
  echo "   - TELEGRAM_BOT_TOKEN (from @BotFather)"
  echo "   - TELEGRAM_CHAT_ID (your Telegram user ID)"
else
  echo -e "${GREEN}.env.local already exists${NC}"
fi

echo ""
echo -e "${YELLOW}Step 3: Supabase Database Setup${NC}"
echo "Go to your Supabase dashboard → SQL Editor and run the SQL"
echo "from src/lib/supabase.ts (the commented SQL at the bottom)"
echo ""
echo "URL: https://supabase.com/dashboard/project/frwgeangrthrhcwfpioi/sql"

echo ""
echo -e "${YELLOW}Step 4: Telegram Bot Setup${NC}"
echo "1. Open Telegram and search for @BotFather"
echo "2. Send /newbot and follow instructions"
echo "3. Copy the bot token to TELEGRAM_BOT_TOKEN in .env.local"
echo "4. Search for @userinfobot to get your chat ID"
echo "5. Copy the chat ID to TELEGRAM_CHAT_ID in .env.local"

echo ""
echo -e "${YELLOW}Step 5: Run the development server${NC}"
echo "npm run dev"

echo ""
echo "╔════════════════════════════════════════════════════════════╗"
echo "║  Admin Panel: http://localhost:3000/admin               ║"
echo "║  Main Site:   http://localhost:3000                      ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""
echo -e "${GREEN}Setup complete! Edit .env.local and run: npm run dev${NC}"

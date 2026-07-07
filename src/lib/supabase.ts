import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database types
export interface Product {
  id: string
  name: string
  description: string
  price: number
  color: 'black' | 'white'
  size: string
  image_url: string
  category: string
  in_stock: boolean
  created_at: string
}

export interface Order {
  id?: string
  product_id: string
  product_name: string
  customer_name: string
  customer_phone: string
  customer_city: string
  customer_address: string
  quantity: number
  size: string
  total_price: number
  status: 'pending' | 'confirmed' | 'delivered'
  notes?: string
  created_at?: string
}

// SQL to run in Supabase SQL Editor:
/*
-- Products table
CREATE TABLE products (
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
CREATE TABLE orders (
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

-- Products: public read, authenticated write
CREATE POLICY "Products are viewable by everyone" ON products FOR SELECT USING (true);
CREATE POLICY "Products are insertable by service role" ON products FOR INSERT WITH CHECK (true);
CREATE POLICY "Products are updatable by service role" ON products FOR UPDATE USING (true);
CREATE POLICY "Products are deletable by service role" ON products FOR DELETE USING (true);

-- Orders: public insert, authenticated read
CREATE POLICY "Orders are insertable by everyone" ON orders FOR INSERT WITH CHECK (true);
CREATE POLICY "Orders are viewable by service role" ON orders FOR SELECT USING (true);
CREATE POLICY "Orders are updatable by service role" ON orders FOR UPDATE USING (true);

-- Storage bucket for product images
INSERT INTO storage.buckets (id, name, public) VALUES ('product-images', 'product-images', true);

-- Storage policy
CREATE POLICY "Product images are publicly accessible" ON storage.objects FOR SELECT USING (bucket_id = 'product-images');
CREATE POLICY "Anyone can upload product images" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'product-images');

-- Insert sample products
INSERT INTO products (name, description, price, color, size, image_url) VALUES
('Oversized Tee - Noir', 'Premium heavyweight oversized t-shirt in classic black. 100% cotton, relaxed fit.', 199, 'black', 'M', ''),
('Oversized Tee - Noir', 'Premium heavyweight oversized t-shirt in classic black. 100% cotton, relaxed fit.', 199, 'black', 'L', ''),
('Oversized Tee - Noir', 'Premium heavyweight oversized t-shirt in classic black. 100% cotton, relaxed fit.', 199, 'black', 'XL', ''),
('Oversized Tee - Blanc', 'Premium heavyweight oversized t-shirt in clean white. 100% cotton, relaxed fit.', 199, 'white', 'M', ''),
('Oversized Tee - Blanc', 'Premium heavyweight oversized t-shirt in clean white. 100% cotton, relaxed fit.', 199, 'white', 'L', ''),
('Oversized Tee - Blanc', 'Premium heavyweight oversized t-shirt in clean white. 100% cotton, relaxed fit.', 199, 'white', 'XL', '');
*/

export async function getProducts(): Promise<Product[]> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching products:', error)
    return []
  }

  return data || []
}

export async function createOrder(order: Omit<Order, 'id' | 'created_at'>) {
  const { data, error } = await supabase
    .from('orders')
    .insert(order)
    .select()
    .single()

  if (error) {
    console.error('Error creating order:', error)
    throw error
  }

  return data
}

export async function getOrders(): Promise<Order[]> {
  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching orders:', error)
    return []
  }

  return data || []
}

export async function updateOrderStatus(id: string, status: string) {
  const { error } = await supabase
    .from('orders')
    .update({ status })
    .eq('id', id)

  if (error) throw error
}

export async function addProduct(product: Omit<Product, 'id' | 'created_at'>) {
  const { data, error } = await supabase
    .from('products')
    .insert(product)
    .select()
    .single()

  if (error) throw error
  return data
}

export async function updateProduct(id: string, updates: Partial<Product>) {
  const { error } = await supabase
    .from('products')
    .update(updates)
    .eq('id', id)

  if (error) throw error
}

export async function deleteProduct(id: string) {
  const { error } = await supabase
    .from('products')
    .delete()
    .eq('id', id)

  if (error) throw error
}

export async function uploadImage(file: File, path: string): Promise<string> {
  const { error } = await supabase.storage
    .from('product-images')
    .upload(path, file, { upsert: true })

  if (error) throw error

  const { data } = supabase.storage
    .from('product-images')
    .getPublicUrl(path)

  return data.publicUrl
}

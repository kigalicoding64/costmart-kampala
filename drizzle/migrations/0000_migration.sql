CREATE TABLE public.categories (
  slug text PRIMARY KEY,
  name text NOT NULL,
  short_name text NOT NULL,
  sort_order int NOT NULL DEFAULT 0,
  image_url text
);
GRANT SELECT ON public.categories TO anon, authenticated;
GRANT ALL ON public.categories TO service_role;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Categories are public" ON public.categories FOR SELECT TO anon, authenticated USING (true);

CREATE TABLE public.products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  description text,
  category text NOT NULL REFERENCES public.categories(slug),
  unit text NOT NULL,
  price_ugx int NOT NULL CHECK (price_ugx > 0),
  compare_at_price_ugx int,
  stock int NOT NULL DEFAULT 50,
  images text[] NOT NULL DEFAULT '{}',
  is_featured boolean NOT NULL DEFAULT false,
  rating_avg numeric(2,1) NOT NULL DEFAULT 4.5,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX products_category_idx ON public.products (category, is_featured DESC);
GRANT SELECT ON public.products TO anon, authenticated;
GRANT ALL ON public.products TO service_role;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Products are public" ON public.products FOR SELECT TO anon, authenticated USING (true);

CREATE TABLE public.orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_ref text NOT NULL UNIQUE,
  customer_name text NOT NULL,
  customer_phone text NOT NULL,
  customer_email text,
  delivery_note text,
  fulfillment_type text NOT NULL CHECK (fulfillment_type IN ('delivery','pickup')),
  delivery_address text,
  distance_tier text,
  time_slot text NOT NULL,
  payment_method text NOT NULL CHECK (payment_method IN ('mtn','airtel','cash')),
  payment_status text NOT NULL DEFAULT 'pending',
  status text NOT NULL DEFAULT 'received',
  subtotal int NOT NULL,
  delivery_fee int NOT NULL DEFAULT 0,
  express_fee int NOT NULL DEFAULT 0,
  total int NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.orders TO service_role;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  product_id uuid REFERENCES public.products(id),
  title text NOT NULL,
  unit text NOT NULL,
  image_url text,
  unit_price int NOT NULL,
  quantity int NOT NULL CHECK (quantity > 0),
  line_total int NOT NULL
);
CREATE INDEX order_items_order_idx ON public.order_items (order_id);
CREATE INDEX order_items_product_idx ON public.order_items (product_id);
GRANT ALL ON public.order_items TO service_role;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
# CostMart Kampala

Build a complete, ready-to-use, high-conversion Supermarket E-Commerce Web Application inspired by modern grocery platforms like Tuma250 (tuma250.com), customized specifically for CostMart Supermarket in Kampala, Uganda.

---

### 1. Business Identity, Branding & Localization
- Store Name: CostMart Supermarket
- Location & Tagline: "Opposite Gaddafi National Mosque, Old Kampala, Uganda · Fresh Groceries & Everyday Essentials"
- Operating Hours: Monday to Sunday, 7:00 AM – 11:00 PM
- Customer Support / Inquiries Hotline: +256 777 680 245
- WhatsApp Hotline: +256 772 976 628
- Brand Palette & Visual Identity:
  - Primary Brand Red: #DC2626
  - Primary Brand Green: #16A34A / #15803D
  - Dark Charcoal / Black for typography: #111827
  - Backgrounds: Clean, crisp whites and subtle cool grays (#F9FAFB)
  - Rounded, modern, retail-grade UI with clear visual badges.
- Currency & Locale: Ugandan Shilling (UGX), formatted with comma separators (e.g., "UGX 15,000"). All locations, names, and phone codes must be 100% Ugandan (+256).

---

### 2. Layout & UX Architecture (Tuma250 E-Commerce Style)

1. Top Utility & Announcement Bar:
   - Left: "📍 Opposite Gaddafi Mosque, Old Kampala · Mon–Sun 7:00 AM – 11:00 PM"
   - Center: "⚡ Same-Day Kampala Delivery & Free In-Store Pickup"
   - Right: Clickable phone / WhatsApp hotline: "+256 772 976 628"

2. Main Header:
   - Official CostMart Logo (Shopping cart with red "COST" and green "MART", subtitle "SUPERMARKET").
   - Prominent Central Search Bar with instant search and a category filter dropdown ("All Departments", "Bakery", "Kitchenware", "Toys", "Groceries", "Household", "Beverages").
   - Header Actions: User Account menu, Wishlist, and an interactive Cart Button showing live item count badge and current UGX subtotal.

3. Sticky Aisle / Department Navigation Bar:
   - "Shop by Department" dropdown + quick direct links to the 6 core departments:
     1. Fresh Bakery & Pastries
     2. Kitchenware & Appliances
     3. Kids, Baby & Toys
     4. Fresh Produce & Groceries
     5. Household & Cleaning
     6. Beverages & Dairy

4. Hero Banner & 4 Trust Guarantee Badges (Tuma250 model):
   - Hero Slider / Promo Banner highlighting signature CostMart offers (e.g. In-Store Bakery warm batches, imported cookware sets, kids ride-on toys, fresh Kampala groceries).
   - 4 Value Guarantee Cards directly below the hero:
     1. "Fast Kampala Delivery" — Same-day delivery or express 60–90 min.
     2. "Free Store Pickup" — Collect ready bags at Old Kampala opposite Gaddafi Mosque.
     3. "Daily Fresh Stock" — Bakery warm batches, fresh produce, verified retail quality.
     4. "Everyday Best Prices" — Fair retail supermarket pricing with weekly discounts.

5. Visual Department Tiles ("Shop by Category"):
   - 6 clean, image-rich clickable tiles for fast touch browsing.

6. High-Conversion Department Product Rails:
   - Dedicated horizontal rails for each department (or tabbed showcase) with a "View All (50+)" button for each.
   - Each Product Card must feature:
     - High-quality, clear product photo on a clean background.
     - Unit/package descriptor (e.g., "1 kg", "750 ml", "Pack of 6", "Per Piece", "500 g").
     - Current UGX price and strikethrough original price with a red discount pill (e.g., "-15%").
     - Quick 1-tap "Add to Cart" button that turns into an inline quantity selector (`- 1 +`) once added.
     - Out of stock / Low stock indicators where relevant.

7. Mobile App-Style Bottom Dock (for mobile viewports):
   - Persistent bottom bar: Home · Categories · Search · Orders · Cart (with floating badge).

---

### 3. Comprehensive Sample Product Catalog (300+ Products)
Pre-populate the database with at least 50 realistic, high-quality products per department (300+ items total) with proper UGX prices, unit sizes, and working product photos:
1. In-Store Bakery & Pastries (UGX 1,500 – 65,000):
   - Baguettes, butter croissants, sliced sandwich bread, chocolate celebration cakes, meat pies, samosas, donuts, queen cakes, dinner rolls, milk bread, sausage rolls.
2. Kitchenware & Small Appliances (UGX 8,000 – 280,000):
   - Stainless vacuum flasks, non-stick cooking pot sets, electric kettles, smoothie blenders, pressure cookers, chef knives, lunch boxes, thermal food warmers, kitchen scales.
3. Kids, Baby & Toys (UGX 12,000 – 450,000):
   - Battery ride-on cars, push tricycles, kids kick scooters, building blocks, plush teddy bears, baby diapers, baby wipes, feeding bottles, musical learning toys.
4. Fresh Produce & Groceries (UGX 2,000 – 45,000):
   - Matooke bunches & fingers, Irish potatoes, red onions, fresh tomatoes, long-grain rice, maize flour (posho), sunflower cooking oil, sugar, local tea leaves, curry powder.
5. Household & Cleaning (UGX 2,500 – 48,000):
   - Washing detergent powder, liquid dish soap, multipurpose disinfectant, bleach, soft tissue rolls, floor mops & buckets, air freshener, trash bags.
6. Beverages & Dairy (UGX 1,000 – 35,000):
   - Fresh pasteurized milk, flavored yogurt, mineral drinking water (500ml & 5L), soda crates & bottles, fruit juices, instant coffee, energy drinks.

---

### 4. Interactive Slide-Over Basket Drawer & Online Checkout

1. Slide-Over Basket Drawer:
   - Slides from the right upon adding an item or tapping the cart.
   - Shows line items with photo, title, unit size, unit price, quantity increment/decrement, and remove button.
   - Dynamic Free Delivery Progress Bar (e.g., "Add UGX 35,000 more for Free Delivery!").
   - Subtotal, estimated delivery fee, and prominent green "Proceed to Checkout" button.

2. Online Checkout Flow:
   - Step 1: Customer Info (Full Name, Phone Number with +256 prefix, Email, Delivery Note).
   - Step 2: Fulfillment Method:
     - Option A: Home / Office Delivery (Address, Division / Landmark in Kampala).
       - Distance-based automated delivery fees:
         * 0 – 3 km (Old Kampala, City Center, Nakasero): UGX 3,500
         * 3 – 7 km (Kamwokya, Kololo, Mengo, Rubaga): UGX 6,500
         * 7 – 12 km (Ntinda, Nakawa, Makindye, Kansanga): UGX 10,000
         * 12+ km (Naalya, Kyanja, Entebbe Road outskirts): UGX 15,000
     - Option B: Free In-Store Pickup (Ready in 30 mins at CostMart Old Kampala branch, Opposite Gaddafi Mosque).
   - Step 3: Preferred Delivery Time Slot:
     - Morning (8:00 AM – 11:00 AM)
     - Mid-Day (11:00 AM – 2:00 PM)
     - Afternoon (2:00 PM – 5:00 PM)
     - Evening (5:00 PM – 8:30 PM)
     - Express Rush (within 60–90 mins, +UGX 5,000)
   - Step 4: Payment Method:
     - MTN Mobile Money (Uganda prompt)
     - Airtel Money (Uganda prompt)
     - Cash on Delivery / Pay on Store Pickup
   - Step 5: Order Confirmation & Receipt:
     - Generates unique order number (e.g., CM-2026-XXXXX).
     - Full receipt summary with line items, delivery slot, address, and status tracking.
     - Saved in user account under "My Orders".

---

### 5. Backend & Data Architecture
- Use Lovable Cloud / Supabase database with RLS enabled.
- Tables needed:
  - `categories` (slug, name, sort_order, image_url)
  - `products` (id, title, slug, description, category, unit, price_ugx, compare_at_price_ugx, stock, images, is_featured, rating_avg)
  - `orders` & `order_items` (order_ref, customer_name, customer_phone, delivery_address, fulfillment_type, distance_tier, time_slot, payment_method, status, subtotal, delivery_fee, total)
- Provide simple mock payment handling so testing checkouts work instantly out of the box.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/31e99ada-ff0a-4d90-b1f6-f8645b21d75f).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

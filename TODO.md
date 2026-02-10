# Task: Backend-Database Integration for OMG E-commerce Platform

## Plan
- [x] Step 1: Database Schema Setup
  - [x] Initialize Supabase
  - [x] Create products table with all fields
  - [x] Create orders table with user relationship
  - [x] Create order_items table with foreign keys
  - [x] Create user_profiles table
  - [x] Create wishlist table
  - [x] Add indexes for performance
  - [x] Create updated_at triggers
- [x] Step 2: Row Level Security (RLS) Policies
  - [x] Enable RLS on all tables
  - [x] Create public read policy for products
  - [x] Create user-specific policies for orders
  - [x] Create user-specific policies for order_items
  - [x] Create user-specific policies for profiles
  - [x] Create user-specific policies for wishlist
- [x] Step 3: Insert Initial Product Data
  - [x] Migrate all 12 products from mockProducts to database
  - [x] Include all product details (name, slug, price, category, images, ratings)
- [x] Step 4: Frontend Setup
  - [x] Install @supabase/supabase-js
  - [x] Create Supabase client configuration
  - [x] Add environment variables (.env file)
- [x] Step 5: Database API Functions
  - [x] Create getProducts() with category filter
  - [x] Create getProductBySlug()
  - [x] Create getFeaturedProducts()
  - [x] Create searchProducts()
  - [x] Create createOrder() with order items
  - [x] Create getUserOrders()
  - [x] Create getOrderById()
  - [x] Create getUserProfile()
  - [x] Create updateUserProfile()
  - [x] Create wishlist CRUD functions
- [x] Step 6: Authentication System
  - [x] Create AuthContext with Supabase Auth
  - [x] Implement signUp function with password hashing
  - [x] Implement signIn function with JWT tokens
  - [x] Implement signOut function
  - [x] Add session persistence
  - [x] Add auth state listener
- [x] Step 7: Auth Provider Integration
  - [x] Wrap App with AuthProvider
  - [x] Update Login page to use Auth context
  - [x] Add loading states for auth operations
  - [x] Add error handling with toasts
- [x] Step 8: Navbar Authentication UI
  - [x] Import useAuth hook
  - [x] Show user email in dropdown when authenticated
  - [x] Implement logout functionality
  - [x] Update profile dropdown with user info
- [ ] Step 9: Products Page Integration
  - [ ] Replace mockProducts with getProducts() API call
  - [ ] Add loading states while fetching
  - [ ] Add error handling
  - [ ] Implement real-time category filtering
- [ ] Step 10: Product Detail Page Integration
  - [ ] Fetch product by slug from database
  - [ ] Add loading skeleton
  - [ ] Handle product not found
- [ ] Step 11: Home Page Integration
  - [ ] Fetch featured products from database
  - [ ] Update category cards with real data
- [ ] Step 12: Checkout Integration
  - [ ] Require authentication for checkout
  - [ ] Submit order to database via createOrder()
  - [ ] Clear cart after successful order
  - [ ] Redirect to order confirmation
- [ ] Step 13: Create Orders Page
  - [ ] Fetch user orders with getUserOrders()
  - [ ] Display order history
  - [ ] Show order details and status
- [ ] Step 14: Create Profile Page
  - [ ] Fetch user profile
  - [ ] Allow profile editing
  - [ ] Update profile in database
- [ ] Step 15: Wishlist Integration
  - [ ] Fetch wishlist from database
  - [ ] Add/remove wishlist functionality
  - [ ] Show wishlist status on product cards
- [ ] Step 16: Protected Routes
  - [ ] Create ProtectedRoute component
  - [ ] Protect checkout, orders, profile pages
  - [ ] Redirect to login with return URL
- [ ] Step 17: Testing & Validation
  - [ ] Test signup flow
  - [ ] Test login flow
  - [ ] Test product fetching
  - [ ] Test order placement
  - [ ] Test wishlist operations
  - [ ] Run lint and fix errors

## Technical Implementation Details

### API Endpoints (via Supabase Client)
- **Products**: `GET /products` (via getProducts())
- **Product Detail**: `GET /products/:slug` (via getProductBySlug())
- **Create Order**: `POST /orders` (via createOrder())
- **User Orders**: `GET /orders` (via getUserOrders())
- **Wishlist**: `GET/POST/DELETE /wishlist` (via wishlist functions)

### Authentication Flow
1. User signs up → Supabase creates auth.users entry → Create user_profiles entry
2. User logs in → Supabase returns JWT token → Store in localStorage (automatic)
3. Subsequent requests → Token attached automatically by Supabase client
4. Protected actions → Check auth.uid() in RLS policies

### Database Schema
```
products (id, name, slug, description, price, category, inventory_count, image_url, hover_image_url, rating, reviews_count, is_bestseller)
orders (id, user_id FK, order_date, total_amount, status, customer_name, customer_email, customer_phone, delivery_address, delivery_option, delivery_date, delivery_time, payment_method)
order_items (id, order_id FK, product_id FK, quantity, unit_price)
user_profiles (id FK, name, phone, address, city)
wishlist (id, user_id FK, product_id FK)
```

### Real-time Data Flow
- Products: Fetched on page load, cached by React Query (future enhancement)
- Orders: Created on checkout, fetched on orders page
- Wishlist: Real-time add/remove operations
- Auth: Session managed by Supabase, persisted in localStorage

## Notes
- **Supabase URL**: https://vqgdnpbbxcnpdyxzlvwx.supabase.co
- **Authentication**: JWT tokens managed automatically by Supabase
- **Password Security**: Handled by Supabase Auth (bcrypt)
- **RLS Policies**: Ensure users can only access their own data
- **Product Data**: 12 products migrated to database
- **Session Persistence**: Automatic via Supabase client
- **Error Handling**: Toast notifications for all auth/API errors

# OMG E-commerce Backend Integration - Technical Implementation Plan

## Overview
This document outlines the complete backend-database integration for the OMG (Oh My Gudness) luxury e-commerce platform using Supabase as the backend service.

## 1. Database Architecture

### 1.1 Schema Design

#### Products Table
```sql
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  category TEXT NOT NULL,
  inventory_count INTEGER NOT NULL DEFAULT 0,
  image_url TEXT,
  hover_image_url TEXT,
  rating DECIMAL(2, 1) DEFAULT 5.0,
  reviews_count INTEGER DEFAULT 0,
  is_bestseller BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### Orders Table
```sql
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  order_date TIMESTAMPTZ DEFAULT NOW(),
  total_amount DECIMAL(10, 2) NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  delivery_address TEXT NOT NULL,
  delivery_option TEXT NOT NULL,
  delivery_date DATE,
  delivery_time TEXT,
  payment_method TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### Order Items Table
```sql
CREATE TABLE order_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE RESTRICT,
  quantity INTEGER NOT NULL,
  unit_price DECIMAL(10, 2) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### User Profiles Table
```sql
CREATE TABLE user_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT,
  phone TEXT,
  address TEXT,
  city TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### Wishlist Table
```sql
CREATE TABLE wishlist (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, product_id)
);
```

### 1.2 Row Level Security (RLS) Policies

#### Products Policies
- **Public Read**: Anyone can view products
- **Authenticated Write**: Only authenticated users can insert/update products

#### Orders Policies
- **User-Specific Read**: Users can only view their own orders
- **User-Specific Write**: Users can only create/update their own orders

#### Order Items Policies
- **Linked to Orders**: Users can view/create order items only for their own orders

#### User Profiles Policies
- **Self-Access Only**: Users can only view/update their own profile

#### Wishlist Policies
- **User-Specific**: Users can only manage their own wishlist items

## 2. Authentication System

### 2.1 Supabase Auth Integration

**Features:**
- Email/password authentication
- Automatic password hashing (bcrypt)
- JWT token generation and validation
- Session persistence in localStorage
- Automatic token refresh

**Implementation:**
```typescript
// src/lib/supabase.ts
import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(
  process.env.VITE_SUPABASE_URL,
  process.env.VITE_SUPABASE_ANON_KEY,
  {
    auth: {
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: true
    }
  }
);
```

### 2.2 Auth Context

**Location:** `src/contexts/AuthContext.tsx`

**Provides:**
- `user`: Current authenticated user
- `session`: Current session with JWT token
- `loading`: Authentication loading state
- `signUp(email, password, name)`: Register new user
- `signIn(email, password)`: Login existing user
- `signOut()`: Logout user
- `isAuthenticated`: Boolean authentication status

**Usage:**
```typescript
const { user, signIn, signOut, isAuthenticated } = useAuth();
```

## 3. API Functions

### 3.1 Product Management

**Location:** `src/db/api.ts`

#### Get All Products
```typescript
getProducts(category?: string): Promise<Product[]>
```
- Fetches all products with optional category filter
- Returns array of products ordered by creation date

#### Get Product by Slug
```typescript
getProductBySlug(slug: string): Promise<Product | null>
```
- Fetches single product by unique slug
- Returns product or null if not found

#### Get Featured Products
```typescript
getFeaturedProducts(): Promise<Product[]>
```
- Fetches bestseller products
- Limited to 6 products
- Ordered by reviews count

#### Search Products
```typescript
searchProducts(searchTerm: string): Promise<Product[]>
```
- Searches products by name or description
- Case-insensitive search
- Returns matching products

### 3.2 Order Management

#### Create Order
```typescript
createOrder(orderData: OrderData): Promise<Order>
```
- Requires authenticated user
- Creates order and order items in transaction
- Returns created order with ID

**Order Data Structure:**
```typescript
{
  total_amount: number;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  delivery_address: string;
  delivery_option: string;
  delivery_date?: string;
  delivery_time: string;
  payment_method: string;
  items: Array<{
    product_id: string;
    quantity: number;
    unit_price: number;
  }>;
}
```

#### Get User Orders
```typescript
getUserOrders(): Promise<Order[]>
```
- Requires authenticated user
- Fetches all orders for current user
- Includes order items and product details
- Ordered by creation date (newest first)

#### Get Order by ID
```typescript
getOrderById(orderId: string): Promise<Order | null>
```
- Requires authenticated user
- Fetches specific order with items
- Returns null if not found or unauthorized

### 3.3 User Profile Management

#### Get User Profile
```typescript
getUserProfile(): Promise<UserProfile | null>
```
- Requires authenticated user
- Fetches profile for current user

#### Update User Profile
```typescript
updateUserProfile(profileData: ProfileData): Promise<UserProfile>
```
- Requires authenticated user
- Updates or creates profile (upsert)
- Returns updated profile

### 3.4 Wishlist Management

#### Get Wishlist
```typescript
getWishlist(): Promise<WishlistItem[]>
```
- Requires authenticated user
- Fetches wishlist with product details

#### Add to Wishlist
```typescript
addToWishlist(productId: string): Promise<WishlistItem>
```
- Requires authenticated user
- Adds product to wishlist
- Prevents duplicates (unique constraint)

#### Remove from Wishlist
```typescript
removeFromWishlist(productId: string): Promise<boolean>
```
- Requires authenticated user
- Removes product from wishlist

#### Check if in Wishlist
```typescript
isInWishlist(productId: string): Promise<boolean>
```
- Checks if product is in user's wishlist
- Returns false if not authenticated

## 4. Frontend Integration

### 4.1 Authentication Flow

#### Sign Up Flow
1. User fills signup form (name, email, password)
2. Frontend calls `signUp(email, password, name)`
3. Supabase creates user in `auth.users`
4. AuthContext creates entry in `user_profiles`
5. JWT token stored in localStorage
6. User redirected to home/intended page

#### Sign In Flow
1. User fills login form (email, password)
2. Frontend calls `signIn(email, password)`
3. Supabase validates credentials
4. JWT token returned and stored
5. User redirected to home/intended page

#### Session Persistence
- Token automatically stored in localStorage
- On page reload, Supabase checks for valid token
- If valid, user session restored
- If expired, user logged out

### 4.2 Protected Routes

**Implementation Pattern:**
```typescript
// Checkout page example
const { isAuthenticated } = useAuth();

useEffect(() => {
  if (!isAuthenticated) {
    navigate('/login', { state: { from: location } });
  }
}, [isAuthenticated]);
```

**Pages Requiring Authentication:**
- Checkout (`/checkout`)
- Orders (`/orders`)
- Profile (`/profile`)
- Wishlist operations

### 4.3 Product Display Integration

#### Products Page
```typescript
const [products, setProducts] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
  async function fetchProducts() {
    try {
      const data = await getProducts(category);
      setProducts(data);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  }
  fetchProducts();
}, [category]);
```

#### Product Detail Page
```typescript
const [product, setProduct] = useState(null);
const [loading, setLoading] = useState(true);

useEffect(() => {
  async function fetchProduct() {
    try {
      const data = await getProductBySlug(slug);
      setProduct(data);
    } catch (error) {
      console.error('Error fetching product:', error);
    } finally {
      setLoading(false);
    }
  }
  fetchProduct();
}, [slug]);
```

### 4.4 Checkout Integration

```typescript
const handleCheckout = async (formData) => {
  try {
    const orderData = {
      total_amount: cartTotal,
      customer_name: formData.name,
      customer_email: formData.email,
      customer_phone: formData.phone,
      delivery_address: formData.address,
      delivery_option: formData.deliveryOption,
      delivery_date: formData.deliveryDate,
      delivery_time: formData.deliveryTime,
      payment_method: formData.paymentMethod,
      items: cart.map(item => ({
        product_id: item.id,
        quantity: item.quantity,
        unit_price: item.price
      }))
    };

    const order = await createOrder(orderData);
    clearCart();
    navigate(`/order-confirmation/${order.id}`);
  } catch (error) {
    console.error('Error creating order:', error);
    toast({
      title: 'Order failed',
      description: error.message,
      variant: 'destructive'
    });
  }
};
```

## 5. Error Handling

### 5.1 API Error Handling

All API functions include try-catch blocks and log errors:
```typescript
try {
  const { data, error } = await supabase.from('products').select('*');
  if (error) throw error;
  return data;
} catch (error) {
  console.error('Error fetching products:', error);
  throw error;
}
```

### 5.2 Frontend Error Handling

Use toast notifications for user-friendly error messages:
```typescript
try {
  await signIn(email, password);
} catch (error) {
  toast({
    title: 'Sign in failed',
    description: error.message,
    variant: 'destructive'
  });
}
```

## 6. Real-time Data Integrity

### 6.1 Order Creation Flow
1. User completes checkout form
2. Frontend validates form data
3. `createOrder()` called with order data
4. Supabase creates order record (atomic transaction)
5. Order items created in separate table
6. Foreign key constraints ensure data integrity
7. RLS policies ensure user can only create their own orders
8. Success response returned to frontend
9. Cart cleared and user redirected

### 6.2 Data Consistency
- **Foreign Keys**: Ensure referential integrity
- **Unique Constraints**: Prevent duplicate wishlist entries
- **RLS Policies**: Enforce data access rules
- **Transactions**: Atomic order creation (order + items)
- **Cascading Deletes**: Clean up related data automatically

## 7. Performance Optimization

### 7.1 Database Indexes
```sql
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_products_slug ON products(slug);
CREATE INDEX idx_orders_user_id ON orders(user_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_order_items_order_id ON order_items(order_id);
CREATE INDEX idx_order_items_product_id ON order_items(product_id);
CREATE INDEX idx_wishlist_user_id ON wishlist(user_id);
```

### 7.2 Query Optimization
- Use `.maybeSingle()` instead of `.single()` to avoid errors
- Always use `.order()` with `.limit()`
- Select only needed columns when possible
- Use foreign key relationships for joins

## 8. Security Considerations

### 8.1 Authentication Security
- Passwords hashed with bcrypt (handled by Supabase)
- JWT tokens with expiration
- Automatic token refresh
- Secure session storage

### 8.2 Data Access Security
- RLS policies enforce user-specific access
- Foreign key constraints prevent orphaned records
- Input validation on frontend and database level
- SQL injection prevention (parameterized queries)

### 8.3 API Security
- All authenticated requests include JWT token
- Supabase validates token on every request
- RLS policies checked on every database operation
- User can only access their own data

## 9. Testing Strategy

### 9.1 Authentication Testing
- [ ] Test signup with valid credentials
- [ ] Test signup with duplicate email
- [ ] Test login with valid credentials
- [ ] Test login with invalid credentials
- [ ] Test session persistence after page reload
- [ ] Test logout functionality

### 9.2 Product Testing
- [ ] Test fetching all products
- [ ] Test category filtering
- [ ] Test product search
- [ ] Test product detail page
- [ ] Test featured products display

### 9.3 Order Testing
- [ ] Test order creation as authenticated user
- [ ] Test order creation as guest (should fail)
- [ ] Test order history display
- [ ] Test order detail view
- [ ] Test order status updates

### 9.4 Wishlist Testing
- [ ] Test adding product to wishlist
- [ ] Test removing product from wishlist
- [ ] Test duplicate prevention
- [ ] Test wishlist display

## 10. Environment Configuration

### 10.1 Environment Variables
```env
VITE_SUPABASE_URL=https://vqgdnpbbxcnpdyxzlvwx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
VITE_APP_ID=app-9f5q2s385ibl
VITE_API_ENV=production
```

### 10.2 Supabase Configuration
- **Project**: omg-ecommerce
- **Region**: Auto-selected
- **Database**: PostgreSQL 15
- **Auth**: Email/Password enabled
- **RLS**: Enabled on all tables

## 11. Next Steps for Complete Integration

1. **Update Products Page**: Replace mockProducts with database calls
2. **Update Product Detail**: Fetch from database by slug
3. **Update Home Page**: Fetch featured products from database
4. **Update Checkout**: Integrate createOrder() function
5. **Create Orders Page**: Display user order history
6. **Create Profile Page**: Allow profile viewing/editing
7. **Update Wishlist**: Integrate database wishlist functions
8. **Add Loading States**: Show skeletons while fetching data
9. **Add Error Boundaries**: Handle API errors gracefully
10. **Test End-to-End**: Complete user journey from signup to order

## 12. API Endpoint Summary

| Endpoint | Method | Function | Auth Required |
|----------|--------|----------|---------------|
| Products | GET | `getProducts()` | No |
| Product Detail | GET | `getProductBySlug()` | No |
| Featured Products | GET | `getFeaturedProducts()` | No |
| Search Products | GET | `searchProducts()` | No |
| Create Order | POST | `createOrder()` | Yes |
| User Orders | GET | `getUserOrders()` | Yes |
| Order Detail | GET | `getOrderById()` | Yes |
| User Profile | GET | `getUserProfile()` | Yes |
| Update Profile | PUT | `updateUserProfile()` | Yes |
| Get Wishlist | GET | `getWishlist()` | Yes |
| Add to Wishlist | POST | `addToWishlist()` | Yes |
| Remove from Wishlist | DELETE | `removeFromWishlist()` | Yes |

## 13. Database Connection Flow

```
Frontend Component
    ↓
useAuth() / API Function
    ↓
Supabase Client (with JWT token)
    ↓
Supabase API (validates token)
    ↓
PostgreSQL Database (checks RLS policies)
    ↓
Return Data
    ↓
Update Frontend State
    ↓
Render UI
```

## Conclusion

This implementation provides a complete, secure, and scalable backend integration for the OMG e-commerce platform. The system uses industry-standard practices for authentication, data security, and real-time data integrity. All user actions are immediately reflected in the database, and the RLS policies ensure data privacy and security.

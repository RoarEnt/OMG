# Task: Backend-Database Integration for OMG E-commerce Platform

## Plan
- [x] Step 1-8: Database setup, RLS policies, product migration, API functions, authentication system
- [x] Step 9: Wishlist Button Functionality
  - [x] Import wishlist API functions in ProductDetail page
  - [x] Add state for wishlist status (inWishlist, wishlistLoading)
  - [x] Create checkWishlistStatus function to check if product is in wishlist
  - [x] Create handleWishlistToggle function for add/remove operations
  - [x] Update Heart button with onClick handler
  - [x] Add visual feedback (filled heart when in wishlist, secondary color)
  - [x] Add authentication check (redirect to login if not authenticated)
  - [x] Add toast notifications for wishlist operations
  - [x] Add loading state to prevent multiple clicks
- [x] Step 10: Midnight Surprise Time Slot Fix
  - [x] Update Checkout page to conditionally render time slot
  - [x] Show fixed "Midnight Surprise (00:00)" text when midnight option selected
  - [x] Display Moon icon with fixed text in muted background
  - [x] Show dropdown with 3 options (Morning, Afternoon, Evening) for other delivery options
  - [x] Remove "Midnight Surprise" from dropdown options
- [ ] Step 11: Products Page Integration
  - [ ] Replace mockProducts with getProducts() API call
  - [ ] Add loading states while fetching
  - [ ] Add error handling
  - [ ] Implement real-time category filtering
- [ ] Step 12: Product Detail Page Integration
  - [ ] Fetch product by slug from database
  - [ ] Add loading skeleton
  - [ ] Handle product not found
- [ ] Step 13: Home Page Integration
  - [ ] Fetch featured products from database
  - [ ] Update category cards with real data
- [ ] Step 14: Checkout Integration
  - [ ] Require authentication for checkout
  - [ ] Submit order to database via createOrder()
  - [ ] Clear cart after successful order
  - [ ] Redirect to order confirmation
- [ ] Step 15: Create Orders Page
  - [ ] Fetch user orders with getUserOrders()
  - [ ] Display order history
  - [ ] Show order details and status
- [ ] Step 16: Create Profile Page
  - [ ] Fetch user profile
  - [ ] Allow profile editing
  - [ ] Update profile in database
- [ ] Step 17: Wishlist Page Integration
  - [ ] Fetch wishlist from database using getWishlist()
  - [ ] Display wishlist items with product details
  - [ ] Add remove functionality
  - [ ] Show empty state when no items
- [ ] Step 18: Protected Routes
  - [ ] Create ProtectedRoute component
  - [ ] Protect checkout, orders, profile pages
  - [ ] Redirect to login with return URL
- [ ] Step 19: Testing & Validation
  - [ ] Test signup flow
  - [ ] Test login flow
  - [ ] Test product fetching
  - [ ] Test order placement
  - [ ] Test wishlist operations
  - [ ] Run lint and fix errors

## Recent Changes

### Wishlist Button Implementation
- **Location**: ProductDetail page (`src/pages/ProductDetail.tsx`)
- **Functionality**: 
  - Heart button now toggles wishlist status
  - Checks authentication before allowing wishlist operations
  - Shows filled heart with secondary color when product is in wishlist
  - Shows outline heart when product is not in wishlist
  - Displays toast notifications for success/error
  - Redirects to login if user is not authenticated
  - Prevents multiple clicks with loading state

### Midnight Surprise Time Slot Fix
- **Location**: Checkout page (`src/pages/Checkout.tsx`)
- **Changes**:
  - When "Midnight Surprise" delivery option is selected, time slot shows fixed text
  - Displays "Midnight Surprise (00:00)" with Moon icon in muted background
  - Time slot is not editable for midnight delivery
  - For "Scheduled Delivery", dropdown shows 3 options: Morning, Afternoon, Evening
  - Removed "Midnight Surprise" from dropdown options (it's a separate delivery option)

## Technical Implementation Details

### Wishlist Integration Flow
1. User clicks heart icon on product detail page
2. System checks if user is authenticated
3. If not authenticated, redirect to login with return URL
4. If authenticated, check current wishlist status
5. Toggle wishlist (add if not in wishlist, remove if in wishlist)
6. Update UI with filled/outline heart
7. Show toast notification
8. Update wishlist count in navbar (future enhancement)

### Midnight Surprise UX
- Midnight Surprise is a special delivery option (separate from scheduled delivery)
- When selected, delivery time is automatically set to 00:00 (midnight)
- User cannot change the time slot (it's fixed by design)
- Visual feedback: Moon icon + fixed text in muted background
- Date selector remains active (user can choose which date for midnight delivery)

## Notes
- **Wishlist Authentication**: Users must be logged in to use wishlist
- **Wishlist Visual Feedback**: Filled heart (secondary color) = in wishlist, Outline heart = not in wishlist
- **Midnight Surprise**: Fixed time slot at 00:00, cannot be changed
- **Time Slot Options**: Morning (09:00-12:00), Afternoon (13:00-17:00), Evening (18:00-21:00)
- **Delivery Options**: Same-Day (no date picker), Scheduled (date + time slot), Midnight Surprise (date + fixed midnight time)

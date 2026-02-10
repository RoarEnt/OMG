import { supabase } from '@/lib/supabase';
import type { Product } from '@/types';

// ============================================
// PRODUCT API FUNCTIONS
// ============================================

/**
 * Fetch all products with optional category filter
 */
export async function getProducts(category?: string) {
  let query = supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false });

  if (category && category !== 'all') {
    query = query.eq('category', category);
  }

  const { data, error } = await query;

  if (error) {
    console.error('Error fetching products:', error);
    throw error;
  }

  return data || [];
}

/**
 * Fetch a single product by slug
 */
export async function getProductBySlug(slug: string) {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('slug', slug)
    .maybeSingle();

  if (error) {
    console.error('Error fetching product:', error);
    throw error;
  }

  return data;
}

/**
 * Fetch featured/bestseller products
 */
export async function getFeaturedProducts() {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('is_bestseller', true)
    .order('reviews_count', { ascending: false })
    .limit(6);

  if (error) {
    console.error('Error fetching featured products:', error);
    throw error;
  }

  return data || [];
}

/**
 * Search products by name or description
 */
export async function searchProducts(searchTerm: string) {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .or(`name.ilike.%${searchTerm}%,description.ilike.%${searchTerm}%`)
    .order('name');

  if (error) {
    console.error('Error searching products:', error);
    throw error;
  }

  return data || [];
}

// ============================================
// ORDER API FUNCTIONS
// ============================================

/**
 * Create a new order with order items
 */
export async function createOrder(orderData: {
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
}) {
  // Get current user
  const { data: { user }, error: userError } = await supabase.auth.getUser();

  if (userError || !user) {
    throw new Error('User must be authenticated to place an order');
  }

  // Create order
  const { data: order, error: orderError } = await supabase
    .from('orders')
    .insert({
      user_id: user.id,
      total_amount: orderData.total_amount,
      customer_name: orderData.customer_name,
      customer_email: orderData.customer_email,
      customer_phone: orderData.customer_phone,
      delivery_address: orderData.delivery_address,
      delivery_option: orderData.delivery_option,
      delivery_date: orderData.delivery_date || null,
      delivery_time: orderData.delivery_time,
      payment_method: orderData.payment_method,
      status: 'pending'
    })
    .select()
    .single();

  if (orderError) {
    console.error('Error creating order:', orderError);
    throw orderError;
  }

  // Create order items
  const orderItems = orderData.items.map(item => ({
    order_id: order.id,
    product_id: item.product_id,
    quantity: item.quantity,
    unit_price: item.unit_price
  }));

  const { error: itemsError } = await supabase
    .from('order_items')
    .insert(orderItems);

  if (itemsError) {
    console.error('Error creating order items:', itemsError);
    throw itemsError;
  }

  return order;
}

/**
 * Fetch user's orders
 */
export async function getUserOrders() {
  const { data: { user }, error: userError } = await supabase.auth.getUser();

  if (userError || !user) {
    throw new Error('User must be authenticated');
  }

  const { data, error } = await supabase
    .from('orders')
    .select(`
      *,
      order_items (
        *,
        products (*)
      )
    `)
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching orders:', error);
    throw error;
  }

  return data || [];
}

/**
 * Fetch a single order by ID
 */
export async function getOrderById(orderId: string) {
  const { data: { user }, error: userError } = await supabase.auth.getUser();

  if (userError || !user) {
    throw new Error('User must be authenticated');
  }

  const { data, error } = await supabase
    .from('orders')
    .select(`
      *,
      order_items (
        *,
        products (*)
      )
    `)
    .eq('id', orderId)
    .eq('user_id', user.id)
    .maybeSingle();

  if (error) {
    console.error('Error fetching order:', error);
    throw error;
  }

  return data;
}

// ============================================
// USER PROFILE API FUNCTIONS
// ============================================

/**
 * Get user profile
 */
export async function getUserProfile() {
  const { data: { user }, error: userError } = await supabase.auth.getUser();

  if (userError || !user) {
    throw new Error('User must be authenticated');
  }

  const { data, error } = await supabase
    .from('user_profiles')
    .select('*')
    .eq('id', user.id)
    .maybeSingle();

  if (error) {
    console.error('Error fetching profile:', error);
    throw error;
  }

  return data;
}

/**
 * Update user profile
 */
export async function updateUserProfile(profileData: {
  name?: string;
  phone?: string;
  address?: string;
  city?: string;
}) {
  const { data: { user }, error: userError } = await supabase.auth.getUser();

  if (userError || !user) {
    throw new Error('User must be authenticated');
  }

  const { data, error } = await supabase
    .from('user_profiles')
    .upsert({
      id: user.id,
      ...profileData
    })
    .select()
    .single();

  if (error) {
    console.error('Error updating profile:', error);
    throw error;
  }

  return data;
}

// ============================================
// WISHLIST API FUNCTIONS
// ============================================

/**
 * Get user's wishlist
 */
export async function getWishlist() {
  const { data: { user }, error: userError } = await supabase.auth.getUser();

  if (userError || !user) {
    throw new Error('User must be authenticated');
  }

  const { data, error } = await supabase
    .from('wishlist')
    .select(`
      *,
      products (*)
    `)
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching wishlist:', error);
    throw error;
  }

  return data || [];
}

/**
 * Add product to wishlist
 */
export async function addToWishlist(productId: string) {
  const { data: { user }, error: userError } = await supabase.auth.getUser();

  if (userError || !user) {
    throw new Error('User must be authenticated');
  }

  const { data, error } = await supabase
    .from('wishlist')
    .insert({
      user_id: user.id,
      product_id: productId
    })
    .select()
    .single();

  if (error) {
    console.error('Error adding to wishlist:', error);
    throw error;
  }

  return data;
}

/**
 * Remove product from wishlist
 */
export async function removeFromWishlist(productId: string) {
  const { data: { user }, error: userError } = await supabase.auth.getUser();

  if (userError || !user) {
    throw new Error('User must be authenticated');
  }

  const { error } = await supabase
    .from('wishlist')
    .delete()
    .eq('user_id', user.id)
    .eq('product_id', productId);

  if (error) {
    console.error('Error removing from wishlist:', error);
    throw error;
  }

  return true;
}

/**
 * Check if product is in wishlist
 */
export async function isInWishlist(productId: string): Promise<boolean> {
  const { data: { user }, error: userError } = await supabase.auth.getUser();

  if (userError || !user) {
    return false;
  }

  const { data, error } = await supabase
    .from('wishlist')
    .select('id')
    .eq('user_id', user.id)
    .eq('product_id', productId)
    .maybeSingle();

  if (error) {
    console.error('Error checking wishlist:', error);
    return false;
  }

  return !!data;
}

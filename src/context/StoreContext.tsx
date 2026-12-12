import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { CartItem, DeliveryMethod, Order, PaymentMethod, ProductReview } from '../types/store';
import { getProductById } from '../data/products';
import { INITIAL_REVIEWS } from '../data/reviews';

export const FREE_DELIVERY_THRESHOLD = 1000000;
export const STANDARD_DELIVERY_FEE = 35000;

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  orders: Order[];
  reviews: ProductReview[];
  promoCode: string;
  setPromoCode: (code: string) => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  toast: string | null;
  showToast: (msg: string) => void;
  addToCart: (productId: string, variant?: string, quantity?: number, openDrawer?: boolean) => void;
  updateCartQuantity: (productId: string, variant: string, quantity: number) => void;
  removeFromCart: (productId: string, variant: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  cartCount: number;
  cartSubtotal: number;
  discountAmount: number;
  deliveryFee: number;
  cartTotal: number;
  addReview: (review: Omit<ProductReview, 'id' | 'date'>) => void;
  placeOrder: (input: {
    customerName: string;
    phone: string;
    region: string;
    address: string;
    deliveryMethod: DeliveryMethod;
    paymentMethod: PaymentMethod;
    note?: string;
  }) => Order;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function loadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => loadStorage('sarbon_cart_v1', []));
  const [wishlist, setWishlist] = useState<string[]>(() => loadStorage('sarbon_wishlist_v1', []));
  const [orders, setOrders] = useState<Order[]>(() => loadStorage('sarbon_orders_v1', []));
  const [reviews, setReviews] = useState<ProductReview[]>(() =>
    loadStorage('sarbon_reviews_v1', INITIAL_REVIEWS)
  );
  const [promoCode, setPromoCode] = useState<string>(() =>
    loadStorage('sarbon_promo_v1', '')
  );
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('sarbon_cart_v1', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('sarbon_wishlist_v1', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('sarbon_orders_v1', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('sarbon_reviews_v1', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem('sarbon_promo_v1', JSON.stringify(promoCode));
  }, [promoCode]);

  const showToast = (msg: string) => {
    setToast(msg);
  };

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const addToCart = (
    productId: string,
    variant?: string,
    quantity = 1,
    openDrawer = true
  ) => {
    const product = getProductById(productId);
    if (!product) return;
    const chosenVariant = variant || product.variants[0] || 'Standart';

    setCart((prev) => {
      const idx = prev.findIndex(
        (item) => item.productId === productId && item.variant === chosenVariant
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = {
          ...next[idx],
          quantity: Math.min(20, next[idx].quantity + quantity),
        };
        return next;
      }
      return [...prev, { productId, variant: chosenVariant, quantity }];
    });

    if (openDrawer) {
      setIsCartOpen(true);
    } else {
      showToast(`"${product.name}" savatchaga qo'shildi`);
    }
  };

  const updateCartQuantity = (productId: string, variant: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, variant);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId && item.variant === variant
          ? { ...item, quantity: Math.min(20, quantity) }
          : item
      )
    );
  };

  const removeFromCart = (productId: string, variant: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.productId === productId && item.variant === variant))
    );
  };

  const clearCart = () => {
    setCart([]);
    setPromoCode('');
  };

  const toggleWishlist = (productId: string) => {
    const product = getProductById(productId);
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        if (product) showToast(`"${product.name}" sevimlilardan olib tashlandi`);
        return prev.filter((id) => id !== productId);
      }
      if (product) showToast(`"${product.name}" sevimlilarga saqlandi`);
      return [productId, ...prev];
    });
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  const cartCount = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(() => {
    return cart.reduce((acc, item) => {
      const product = getProductById(item.productId);
      return acc + (product ? product.price * item.quantity : 0);
    }, 0);
  }, [cart]);

  const discountRate = useMemo(() => {
    const clean = promoCode.trim().toUpperCase();
    if (clean === 'SARBON10') return 0.1;
    if (clean === 'YANGI5') return 0.05;
    return 0;
  }, [promoCode]);

  const discountAmount = Math.round(cartSubtotal * discountRate);
  const discountedSubtotal = Math.max(0, cartSubtotal - discountAmount);
  const deliveryFee =
    cart.length === 0 || discountedSubtotal >= FREE_DELIVERY_THRESHOLD
      ? 0
      : STANDARD_DELIVERY_FEE;
  const cartTotal = discountedSubtotal + deliveryFee;

  const addReview = (review: Omit<ProductReview, 'id' | 'date'>) => {
    const newRev: ProductReview = {
      ...review,
      id: `rev-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
    };
    setReviews((prev) => [newRev, ...prev]);
    showToast('Fikringiz uchun rahmat! Sharhingiz joylandi.');
  };

  const placeOrder = (input: {
    customerName: string;
    phone: string;
    region: string;
    address: string;
    deliveryMethod: DeliveryMethod;
    paymentMethod: PaymentMethod;
    note?: string;
  }): Order => {
    const finalDeliveryFee =
      input.deliveryMethod === 'pickup'
        ? 0
        : discountedSubtotal >= FREE_DELIVERY_THRESHOLD
          ? 0
          : STANDARD_DELIVERY_FEE;

    const orderItems = cart
      .map((item) => {
        const p = getProductById(item.productId);
        if (!p) return null;
        return {
          productId: p.id,
          name: p.name,
          brand: p.brand,
          image: p.image,
          variant: item.variant,
          price: p.price,
          quantity: item.quantity,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    const newOrder: Order = {
      id: `SRB-${Math.floor(100000 + Math.random() * 900000)}`,
      createdAt: new Date().toISOString(),
      customerName: input.customerName,
      phone: input.phone,
      region: input.region,
      address: input.address,
      deliveryMethod: input.deliveryMethod,
      paymentMethod: input.paymentMethod,
      note: input.note,
      items: orderItems,
      subtotal: cartSubtotal,
      discount: discountAmount,
      deliveryFee: finalDeliveryFee,
      total: discountedSubtotal + finalDeliveryFee,
      promoCode: discountAmount > 0 ? promoCode.trim().toUpperCase() : undefined,
      status: 'Tasdiqlandi',
    };

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        orders,
        reviews,
        promoCode,
        setPromoCode,
        isCartOpen,
        setIsCartOpen,
        isSearchOpen,
        setIsSearchOpen,
        toast,
        showToast,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        isWishlisted,
        cartCount,
        cartSubtotal,
        discountAmount,
        deliveryFee,
        cartTotal,
        addReview,
        placeOrder,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}

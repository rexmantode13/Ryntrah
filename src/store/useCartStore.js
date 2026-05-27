import { create } from 'zustand';

// Helper to safely write to localStorage
const setLocalStorageItem = (key, value) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem(key, JSON.stringify(value));
  }
};

// Helper to safely read from localStorage (client-side only)
const readLocalStorage = (key, defaultValue) => {
  try {
    const saved = localStorage.getItem(key);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.error("Error parsing localStorage key: " + key, e);
  }
  return defaultValue;
};

export const useCartStore = create((set) => ({
  // Cart Items: Array of { product, size, quantity }
  // Start empty — hydrated on client via hydrateFromStorage()
  cart: [],
  
  // Wishlist: Array of product IDs
  wishlist: [],

  // Hydrate store from localStorage (call this in a useEffect on client)
  hydrateFromStorage: () => {
    set({
      cart: readLocalStorage('ryntrah_cart', []),
      wishlist: readLocalStorage('ryntrah_wishlist', []),
    });
  },
  
  // UI States
  isCartOpen: false,
  isSearchOpen: false,
  isCheckoutOpen: false,
  searchQuery: "",
  
  // Temporary Order details (for confirmation page)
  tempOrder: null,

  // Setters
  setCartOpen: (open) => set({ isCartOpen: open }),
  setSearchOpen: (open) => set({ isSearchOpen: open }),
  setCheckoutOpen: (open) => set({ isCheckoutOpen: open }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  setTempOrder: (order) => set({ tempOrder: order }),

  // Cart Actions
  addToCart: (product, size) => {
    set((state) => {
      const existingItemIndex = state.cart.findIndex(
        (item) => item.product.id === product.id && item.size === size
      );

      let newCart;
      if (existingItemIndex > -1) {
        newCart = [...state.cart];
        newCart[existingItemIndex].quantity += 1;
      } else {
        newCart = [...state.cart, { product, size, quantity: 1 }];
      }

      setLocalStorageItem('ryntrah_cart', newCart);
      return { cart: newCart, isCartOpen: true }; // Open cart drawer on add
    });
  },

  removeFromCart: (productId, size) => {
    set((state) => {
      const newCart = state.cart.filter(
        (item) => !(item.product.id === productId && item.size === size)
      );
      setLocalStorageItem('ryntrah_cart', newCart);
      return { cart: newCart };
    });
  },

  updateQuantity: (productId, size, quantity) => {
    set((state) => {
      if (quantity <= 0) {
        const newCart = state.cart.filter(
          (item) => !(item.product.id === productId && item.size === size)
        );
        setLocalStorageItem('ryntrah_cart', newCart);
        return { cart: newCart };
      }
      
      const newCart = state.cart.map((item) => {
        if (item.product.id === productId && item.size === size) {
          return { ...item, quantity };
        }
        return item;
      });
      
      setLocalStorageItem('ryntrah_cart', newCart);
      return { cart: newCart };
    });
  },

  clearCart: () => {
    setLocalStorageItem('ryntrah_cart', []);
    set({ cart: [] });
  },

  // Wishlist Actions
  toggleWishlist: (productId) => {
    set((state) => {
      const isInWishlist = state.wishlist.includes(productId);
      let newWishlist;
      if (isInWishlist) {
        newWishlist = state.wishlist.filter((id) => id !== productId);
      } else {
        newWishlist = [...state.wishlist, productId];
      }
      setLocalStorageItem('ryntrah_wishlist', newWishlist);
      return { wishlist: newWishlist };
    });
  }
}));

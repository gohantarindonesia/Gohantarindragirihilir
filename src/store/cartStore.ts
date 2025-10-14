import create from 'zustand';

interface MenuItem {
  id: string;
  name: string;
  price: number;
  // Mungkin ada properti lain seperti imageUrl, description, dll.
}

interface CartItem extends MenuItem {
  quantity: number;
}

interface CartState {
  items: CartItem[];
  addToCart: (item: MenuItem) => void;
  removeFromCart: (itemId: string) => void;
  increaseQuantity: (itemId: string) => void;
  decreaseQuantity: (itemId: string) => void;
  clearCart: () => void;
  totalItems: () => number;
  totalPrice: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],

  addToCart: (item) =>
    set((state) => {
      const existingItem = state.items.find((i) => i.id === item.id);
      if (existingItem) {
        // Jika item sudah ada, tingkatkan jumlahnya
        return {
          items: state.items.map((i) =>
            i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
          ),
        };
      } else {
        // Jika item belum ada, tambahkan ke keranjang dengan jumlah 1
        return { items: [...state.items, { ...item, quantity: 1 }] };
      }
    }),

  removeFromCart: (itemId) =>
    set((state) => ({ items: state.items.filter((i) => i.id !== itemId) })),

  increaseQuantity: (itemId) =>
    set((state) => ({
      items: state.items.map((i) =>
        i.id === itemId ? { ...i, quantity: i.quantity + 1 } : i
      ),
    })),

  decreaseQuantity: (itemId) =>
    set((state) => ({
      items: state.items
        .map((i) =>
          i.id === itemId ? { ...i, quantity: i.quantity - 1 } : i
        )
        .filter((i) => i.quantity > 0), // Hapus item jika jumlahnya mencapai 0
    })),

  clearCart: () => set({ items: [] }),

  totalItems: () => get().items.reduce((total, item) => total + item.quantity, 0),

  totalPrice: () =>
    get().items.reduce((total, item) => total + item.price * item.quantity, 0),
}));

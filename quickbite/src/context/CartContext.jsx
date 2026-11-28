import { createContext, useContext, useMemo, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [coupon, setCoupon] = useState(null);
  const [orders, setOrders] = useState([
    {
      id: "QB1024",
      total: 691,
      status: "Out for Delivery",
      items: [
        { name: "Chicken Biryani", quantity: 2, price: 220 },
        { name: "Coke", quantity: 1, price: 60 }
      ]
    },
    {
      id: "QB1018",
      total: 420,
      status: "Delivered",
      items: [
        { name: "Margherita Pizza", quantity: 1, price: 299 },
        { name: "Garlic Bread", quantity: 1, price: 149 }
      ]
    }
  ]);

  const addToCart = (item) => {
    setCartItems((current) => {
      const existing = current.find((cartItem) => cartItem.id === item.id);

      if (existing) {
        return current.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }

      return [...current, { ...item, quantity: 1 }];
    });
  };

  const updateQuantity = (itemId, delta) => {
    setCartItems((current) =>
      current
        .map((item) =>
          item.id === itemId
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (itemId) => {
    setCartItems((current) => current.filter((item) => item.id !== itemId));
  };

  const clearCart = () => setCartItems([]);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const deliveryFee = subtotal > 0 ? 40 : 0;
  const gst = Math.round(subtotal * 0.05);
  const discount = coupon ? coupon.discount : 0;
  const total = Math.max(0, subtotal + deliveryFee + gst - discount);

  const placeOrder = (paymentMethod, address) => {
    if (!cartItems.length) return null;

    const newOrder = {
      id: `QB${Math.floor(1000 + Math.random() * 9000)}`,
      total,
      status: "Order Placed",
      paymentMethod,
      address,
      items: cartItems.map((item) => ({
        name: item.name,
        quantity: item.quantity,
        price: item.price
      }))
    };

    setOrders((current) => [newOrder, ...current]);
    clearCart();
    setCoupon(null);
    return newOrder;
  };

  const cancelOrder = (orderId) => {
    setOrders((current) =>
      current.map((order) =>
        order.id === orderId ? { ...order, status: "Cancelled" } : order
      )
    );
  };

  const value = useMemo(
    () => ({
      cartItems,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      cartCount,
      subtotal,
      deliveryFee,
      gst,
      total,
      coupon,
      setCoupon,
      discount,
      placeOrder,
      cancelOrder,
      orders
    }),
    [cartItems, coupon, subtotal, total, orders, cartCount]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  return useContext(CartContext);
}

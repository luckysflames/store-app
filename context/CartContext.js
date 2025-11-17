// context/CartContext.js
import { createContext, useState, useContext, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const CartContext = createContext();

export function CartProvider({ children }) {
    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true); // чтобы знать, когда товары загрузились

    // === 1. Загрузка корзины из AsyncStorage при старте ===
    useEffect(() => {
        async function loadCart() {
            try {
                const saved = await AsyncStorage.getItem("cart");
                if (saved) {
                    setCartItems(JSON.parse(saved));
                }
            } catch (e) {
                console.warn("Не удалось загрузить корзину", e);
            } finally {
                setLoading(false);
            }
        }
        loadCart();
    }, []);

    // === 2. Автосохранение корзины при любом изменении ===
    useEffect(() => {
        if (!loading) {
            AsyncStorage.setItem("cart", JSON.stringify(cartItems)).catch((e) =>
                console.warn("Не удалось сохранить корзину", e)
            );
        }
    }, [cartItems, loading]);

    // === 3. Функции корзины (те же, что у тебя были) ===
    function addToCart(product) {
        setCartItems((prev) => {
            const existing = prev.find((item) => item.id === product.id);
            if (existing) {
                return prev.map((item) =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prev, { ...product, quantity: 1 }];
        });
    }

    function updateQuantity(productId, newQuantity) {
        if (newQuantity <= 0) {
            removeFromCart(productId);
            return;
        }
        setCartItems((prev) =>
            prev.map((item) => (item.id === productId ? { ...item, quantity: newQuantity } : item))
        );
    }

    function removeFromCart(productId) {
        setCartItems((prev) => prev.filter((item) => item.id !== productId));
    }

    function clearCart() {
        setCartItems([]);
    }

    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return (
        <CartContext.Provider
            value={{
                cartItems,
                addToCart,
                updateQuantity,
                removeFromCart,
                clearCart,
                totalItems,
                totalPrice,
                cartLoading: loading, // если хочешь показывать лоадер
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    return useContext(CartContext);
}

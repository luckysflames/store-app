import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { CartProvider } from "./context/CartContext";
import CartScreen from "./pages/CartScreen";
import HomeScreen from "./pages/HomeScreen";
import ProductScreen from "./pages/ProductScreen";
import CheckoutScreen from "./pages/CheckoutScreen";
import { ProductsProvider, useProducts } from "./context/ProductsContext";
import LoadingOverlay from "./components/LoadingOverlay";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function HomeStack() {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Главная" component={HomeScreen} />
            <Stack.Screen name="Товар" component={ProductScreen} />
            <Stack.Screen name="Checkout" component={CheckoutScreen} />
        </Stack.Navigator>
    );
}

function AppContent() {
    const { loading } = useProducts();

    return (
        <>
            <LoadingOverlay visible={loading} />
            <NavigationContainer>
                <Tab.Navigator>
                    <Tab.Screen name="Главная" component={HomeStack} />
                    <Tab.Screen name="Корзина" component={CartScreen} />
                </Tab.Navigator>
            </NavigationContainer>
        </>
    );
}

export default function App() {
    return (
        <ProductsProvider>
            <CartProvider>
                <AppContent />
            </CartProvider>
        </ProductsProvider>
    );
}

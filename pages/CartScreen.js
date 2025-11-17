// pages/CartScreen.js
import { View, Text, FlatList, StyleSheet, Button, Image } from "react-native";
import { useCart } from "../context/CartContext";
import { useNavigation } from "@react-navigation/native";

export default function CartScreen() {
    const { cartItems, updateQuantity, removeFromCart, clearCart, totalPrice } = useCart();
    const navigation = useNavigation();

    if (cartItems.length === 0) {
        return (
            <View style={styles.empty}>
                <Text style={styles.emptyText}>Корзина пуста</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <FlatList
                data={cartItems}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <View style={styles.item}>
                        <Image
                            source={{ uri: item.image }}
                            style={styles.image}
                            resizeMode="contain"
                        />
                        <Text style={styles.title}>{item.title}</Text>
                        <Text style={styles.price}>{item.price} ₽</Text>
                        <View style={styles.controls}>
                            <Button
                                title="-"
                                onPress={() => updateQuantity(item.id, item.quantity - 1)}
                            />
                            <Text style={styles.quantity}>{item.quantity}</Text>
                            <Button
                                title="+"
                                onPress={() => updateQuantity(item.id, item.quantity + 1)}
                            />
                        </View>
                        <Button
                            title="Убрать"
                            color="#e74c3c"
                            onPress={() => removeFromCart(item.id)}
                        />
                    </View>
                )}
            />

            <View style={styles.footer}>
                <Text style={styles.total}>Итого: {totalPrice} ₽</Text>
                <Button title="Очистить корзину" onPress={clearCart} />
                <Button
                    title="Оформить заказ"
                    onPress={() => navigation.navigate("Главная", { screen: "Checkout" })}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#f5f5f5" },
    empty: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f5f5f5",
    },
    emptyText: { fontSize: 20, color: "#999" },
    item: {
        backgroundColor: "#fff",
        padding: 15,
        margin: 8,
        borderRadius: 10,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        elevation: 2,
    },
    image: {
        width: "20%",
        aspectRatio: 1 / 1,
        marginBottom: 10,
        borderRadius: 8,
    },
    title: { fontSize: 16, fontWeight: "600", flex: 1 },
    price: { fontSize: 16, color: "#4CAF50", marginRight: 10 },
    controls: { flexDirection: "row", alignItems: "center", marginHorizontal: 10 },
    footer: {
        padding: 20,
        backgroundColor: "#fff",
        borderTopWidth: 1,
        borderColor: "#eee",
    },
    total: {
        fontSize: 22,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 10,
        color: "#333",
    },
});

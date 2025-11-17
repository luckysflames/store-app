// pages/HomeScreen.js
import { useProducts } from "../context/ProductsContext";
import ProductCard from "../components/ProductCard";
import { FlatList, View, Text, ActivityIndicator } from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function HomeScreen() {
    const navigation = useNavigation();
    const { products, loading, error } = useProducts();

    const handlePress = (product) => {
        navigation.navigate("Товар", { product });
    };

    if (loading) {
        return (
            <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                <ActivityIndicator size="large" color="#000" />
                <Text style={{ marginTop: 10 }}>Загрузка товаров...</Text>
            </View>
        );
    }

    if (error) {
        return (
            <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                <Text>Ошибка: {error}</Text>
            </View>
        );
    }

    return (
        <FlatList
            data={products}
            numColumns={2}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
                <View style={{ flex: 1, padding: 4 }}>
                    <ProductCard product={item} onPress={handlePress} />
                </View>
            )}
            contentContainerStyle={{ padding: 8 }}
        />
    );
}

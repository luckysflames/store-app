import { View, ActivityIndicator, StyleSheet, Modal } from "react-native";

export default function LoadingOverlay({ visible }) {
    if (!visible) return null;

    return (
        <Modal transparent animationType="fade">
            <View style={styles.overlay}>
                <View style={styles.box}>
                    <ActivityIndicator size="large" color="#007AFF" />
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.4)",
        justifyContent: "center",
        alignItems: "center",
    },
    box: {
        backgroundColor: "#fff",
        padding: 30,
        borderRadius: 16,
        elevation: 10,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
    },
});

import React from "react";
import { TouchableOpacity, View, Text, Image, StyleSheet } from "react-native";
import colors from "../theme/colors";
import { fixImage } from "../utils/imageFix";

export default function PerfumeCard({ item, onPress }) {
    return (
        <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.9}>
            <Image 
                source={{ uri: fixImage(item.image_url) }} 
                style={styles.image} 
            />

            <View style={styles.info}>
                <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
                <Text style={styles.brand} numberOfLines={1}>{item.brands?.name}</Text>
                <Text style={styles.price}>Rp {Number(item.price || 0).toLocaleString()}</Text>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: colors.surface,
        borderRadius: 16,
        padding: 12,
        marginBottom: 14,
        shadowColor: "#000",
        shadowOpacity: 0.2,
        shadowRadius: 10,
        elevation: 6
    },
    image: { width: "100%", height: 170, borderRadius: 12 },
    info: { marginTop: 10 },
    name: { color: colors.textPrimary, fontWeight: "700", fontSize: 15 },
    brand: { color: colors.textSecondary, marginTop: 4 },
    price: { color: colors.primary, marginTop: 6, fontWeight: "700" }
});

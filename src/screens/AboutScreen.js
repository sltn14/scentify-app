import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import colors from "../theme/colors";

export default function AboutScreen() {
    return (
        <ScrollView style={styles.container}>
        <Text style={styles.title}>Scentify</Text>
        <Text style={styles.subtitle}>Premium Perfume Catalog</Text>

        <Text style={styles.sectionTitle}>What is Scentify?</Text>
        <Text style={styles.text}>
            Scentify adalah aplikasi katalog parfum modern yang dirancang untuk membantu 
            pengguna menemukan parfum yang paling cocok dengan karakter dan selera mereka. 
            Dengan desain elegan, pengalaman pengguna yang halus, serta data parfum yang lengkap,
            Scentify memberikan pengalaman eksplorasi parfum yang lebih menyenangkan.
        </Text>

        <Text style={styles.sectionTitle}>Features</Text>
        <Text style={styles.text}>• Katalog parfum lengkap</Text>
        <Text style={styles.text}>• Review & Rating dari pengguna</Text>
        <Text style={styles.text}>• Wishlist</Text>
        <Text style={styles.text}>• Recently Viewed</Text>
        <Text style={styles.text}>• Filter by Category & Brand</Text>

        <Text style={styles.sectionTitle}>Developer</Text>
        <Text style={styles.text}>
            App developed by Sultan • Computer Engineering Student  
        </Text>

        <Text style={styles.sectionTitle}>Version</Text>
        <Text style={styles.text}>1.0.0</Text>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background, padding: 20 },
    title: { color: colors.textPrimary, fontSize: 30, fontWeight: "800" },
    subtitle: { color: colors.textSecondary, marginBottom: 20 },
    sectionTitle: { color: "#fff", fontSize: 18, fontWeight: "700", marginTop: 20 },
    text: { color: "#ccc", lineHeight: 22, marginTop: 6 },
});

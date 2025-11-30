import React, { useEffect, useRef, useState } from "react";
import {
    View, Text, TouchableOpacity, Image,
    StyleSheet, FlatList, Animated, ScrollView
} from "react-native";
import api from "../api/axios";
import colors from "../theme/colors";
import { fixImage } from "../utils/imageFix";

export default function HomeScreen({ navigation }) {
    const [featured, setFeatured] = useState([]);
    const [brands, setBrands] = useState([]);
    const [categories, setCategories] = useState([]);
    const scrollY = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        (async () => {
        try {
            const [p, b, c] = await Promise.all([
            api.get("/perfumes"),
            api.get("/brands"),
            api.get("/categories"),
            ]);

            const perfumes = p.data || [];
            const top = perfumes.slice(0, 6);
            setFeatured(top);
            setBrands(b.data || []);
            setCategories(c.data || []);
        } catch (e) {}
        })();
    }, []);

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
            <Text style={styles.title}>Scentify</Text>
            <TouchableOpacity onPress={() => navigation.navigate("Profile")}>
            <Image 
                source={{ uri: "https://via.placeholder.com/80" }} 
                style={styles.avatar}
            />
            </TouchableOpacity>
        </View>

        {/* Hero */}
        <View style={styles.heroWrap}>
            <Image 
            source={{ uri: fixImage("https://images.unsplash.com/photo-1495121605193-b116b5b09a6b") }}
            style={styles.heroImage}
            />
            <View style={styles.heroOverlay} />
            <View style={styles.heroContent}>
            <Text style={styles.heroTitle}>Find your signature scent</Text>
            <TouchableOpacity
                style={styles.cta}
                onPress={() => navigation.navigate("Catalog", { screen: "PerfumeList" })}
            >
                <Text style={styles.ctaText}>Browse</Text>
            </TouchableOpacity>
            </View>
        </View>

        {/* Trending */}
        <Text style={styles.sectionTitle}>Trending</Text>
        <FlatList
            data={featured}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingLeft: 16, paddingVertical: 10 }}
            renderItem={({ item }) => (
            <TouchableOpacity
                style={styles.trendCard}
                onPress={() => navigation.navigate("PerfumeDetail", { id: item.id })}
            >
                <Image 
                source={{ uri: fixImage(item.image_url) }} 
                style={styles.trendImage}
                />
                <Text style={styles.trendName}>{item.name}</Text>
            </TouchableOpacity>
            )}
        />

        {/* Brands */}
        <Text style={styles.sectionTitle}>Brands</Text>
        <FlatList
            data={brands}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingLeft: 16, paddingVertical: 10 }}
            renderItem={({ item }) => (
            <TouchableOpacity
                style={styles.brandCard}
                onPress={() =>
                navigation.navigate("Catalog", { screen: "PerfumeList", params: { brand: item.id } })
                }
            >
                <Image 
                source={{ uri: fixImage(item.logo_url) }} 
                style={styles.brandImg}
                />
                <Text style={styles.brandName}>{item.name}</Text>
            </TouchableOpacity>
            )}
        />

        {/* Categories */}
        <Text style={[styles.sectionTitle, { marginLeft: 16 }]}>Categories</Text>
        <View style={styles.catGrid}>
            {categories.map(cat => (
            <TouchableOpacity
                key={cat.id}
                style={styles.catCard}
                onPress={() =>
                navigation.navigate("Catalog", { screen: "PerfumeList", params: { category: cat.id } })
                }
            >
                <Text style={styles.catText}>{cat.name}</Text>
            </TouchableOpacity>
            ))}
        </View>

        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },

    header: { flexDirection: "row", justifyContent: "space-between", padding: 16 },
    title: { color: "#fff", fontSize: 26, fontWeight: "800" },
    avatar: { width: 40, height: 40, borderRadius: 20 },

    heroWrap: {
        height: 210,
        marginHorizontal: 16,
        borderRadius: 16,
        overflow: "hidden",
        marginBottom: 14
    },
    heroImage: { width: "100%", height: "100%", resizeMode: "cover" },
    heroOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: "rgba(0,0,0,0.38)" },
    heroContent: { position: "absolute", left: 0, right: 0,bottom: 26, allignItems: "center" },
    heroTitle: { color: "#fff", fontSize: 22, fontWeight: "800", textAlign: "center" },
    cta: { backgroundColor: colors.primary, marginTop: 12, paddingVertical: 8, paddingHorizontal: 200, borderRadius: 40 },
    ctaText: { color: "#fff", fontWeight: "700" },

    sectionTitle: { color: "#fff", fontSize: 18, fontWeight: "700", marginTop: 16, marginLeft: 16 },
    trendCard: { marginRight: 14 },
    trendImage: { width: 120, height: 150, borderRadius: 12 },
    trendName: { color: "#fff", marginTop: 6, width: 120 },

    brandCard: { marginRight: 14, alignItems: "center" },
    brandImg: { width: 80, height: 80, borderRadius: 12, backgroundColor: "#222" },
    brandName: { color: "#fff", marginTop: 6 },

    catGrid: { flexDirection: "row", flexWrap: "wrap", padding: 16 },
    catCard: {
        backgroundColor: colors.surface,
        paddingVertical: 10,
        paddingHorizontal: 14,
        borderRadius: 12,
        marginRight: 10,
        marginBottom: 10
    },
    catText: { color: "#fff", fontWeight: "700" }
});

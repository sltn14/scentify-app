import React, { useEffect, useState } from "react";
import {
    View, Text, Image, ScrollView, TouchableOpacity,
    ActivityIndicator, StyleSheet, Dimensions
} from "react-native";
import api from "../api/axios";
import colors from "../theme/colors";

import ReviewList from "../components/ReviewList";
import AddReviewModal from "../components/AddReviewModal";

import { addRecentlyViewed } from "../utils/recentStorage";
import { toggleWishlist, getWishlist } from "../utils/wishlistStorage";
import { fixImage } from "../utils/imageFix";

import { MaterialIcons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

export default function PerfumeDetailScreen({ route }) {
    const { id } = route.params;

    const [item, setItem] = useState(null);
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modalVisible, setModalVisible] = useState(false);
    const [isWish, setIsWish] = useState(false);

    async function load() {
        try {
            const p = await api.get(`/perfumes/${id}`);
            setItem(p.data);

            const r = await api.get(`/reviews/${id}`);
            setReviews(r.data);

            // Recently viewed
            addRecentlyViewed({
                id: p.data.id,
                name: p.data.name,
                price: p.data.price,
                image_url: fixImage(p.data.image_url),
                brands: p.data.brands
            });

            // Wishlist status
            const w = await getWishlist();
            setIsWish(w.some(x => x.id === p.data.id));

        } catch (e) {
            console.log("LOAD ERROR", e);
        }
        finally {
            setLoading(false);
        }
    }

    async function handleWishlist() {
        await toggleWishlist({
            id: item.id,
            name: item.name,
            price: item.price,
            image_url: item.image_url,
            brands: item.brands,
        });

        const w = await getWishlist();
        setIsWish(w.some(x => x.id === item.id));
    }

    async function addReview(data) {
        try {
            await api.post(`/reviews/${id}`, data);
            load();
            setModalVisible(false);
        } catch (e) {
            console.log("ADD REVIEW ERR", e);
        }
    }

    useEffect(() => {
        load();
    }, []);

    if (loading || !item)
        return (
            <View style={styles.loader}>
                <ActivityIndicator size="large" color={colors.primary} />
            </View>
        );

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

            {/* HERO IMAGE */}
            <View style={styles.heroWrap}>
                <Image 
                    source={{ uri: fixImage(item.image_url) }} 
                    style={styles.heroImage}
                />
            </View>

            {/* Floating Wishlist Button */}
            <TouchableOpacity
                onPress={handleWishlist}
                style={styles.wishlistBtn}
            >
                <MaterialIcons
                    name={isWish ? "favorite" : "favorite-border"}
                    size={30}
                    color={colors.primary}
                />
            </TouchableOpacity>

            {/* MAIN CONTENT */}
            <View style={styles.box}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.brand}>{item.brands?.name}</Text>
                <Text style={styles.price}>Rp {item.price?.toLocaleString()}</Text>

                <Text style={styles.section}>Description</Text>
                <Text style={styles.desc}>{item.description}</Text>

                <Text style={styles.section}>Notes</Text>
                <Text style={styles.desc}>{item.notes}</Text>
            </View>

            {/* Review Header */}
            <View style={styles.reviewHeader}>
                <Text style={styles.reviewTitle}>Reviews</Text>

                <TouchableOpacity
                    style={styles.addBtn}
                    onPress={() => setModalVisible(true)}
                >
                    <Text style={styles.addBtnText}>+ Add Review</Text>
                </TouchableOpacity>
            </View>

            <ReviewList reviews={reviews} />

            <AddReviewModal
                visible={modalVisible}
                onClose={() => setModalVisible(false)}
                onSubmit={addReview}
            />

        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },

    heroWrap: {
        width: "100%",
        height: width * 1.05,
        overflow: "hidden",
        backgroundColor: "#111",
        borderBottomLeftRadius: 16,
        borderBottomRightRadius: 16,
    },
    heroImage: {
        width: "100%",
        height: "100%",
        resizeMode: "cover"
    },

    wishlistBtn: {
        position: "absolute",
        top: 20,
        right: 20,
        backgroundColor: "rgba(0,0,0,0.55)",
        padding: 10,
        borderRadius: 40,
        zIndex: 50,
    },

    box: { padding: 18 },
    name: { color: "#fff", fontSize: 26, fontWeight: "800" },
    brand: { color: "#aaa", fontSize: 16, marginTop: 6 },
    price: { color: colors.primary, fontSize: 20, fontWeight: "800", marginTop: 10 },

    section: { color: "#fff", fontSize: 18, fontWeight: "700", marginTop: 22 },
    desc: { color: "#ccc", marginTop: 6, lineHeight: 22 },

    reviewHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingHorizontal: 18,
        marginTop: 10
    },
    reviewTitle: { color: "#fff", fontSize: 20, fontWeight: "800" },
    addBtn: {
        backgroundColor: colors.primary,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 10
    },
    addBtnText: { color: "#fff", fontWeight: "700" },

    loader: { flex: 1, justifyContent: "center", backgroundColor: colors.background }
});

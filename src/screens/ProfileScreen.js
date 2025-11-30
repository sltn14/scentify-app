import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import colors from "../theme/colors";
import { clearRecently } from "../utils/recentStorage";
import { clearWishlist } from "../utils/wishlistStorage";

export default function ProfileScreen({ navigation }) {

    const onLogout = async () => {
        await clearRecently();
        await clearWishlist();
        navigation.reset({ index: 0, routes: [{ name: "Home" }] });
    };

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            
            <View style={styles.header}>
                <Image
                    source={{ uri: "https://media.cake.me/image/upload/s--3ZRXbIxm--/c_fill,g_face,h_600,w_600/v1692456998/atbzrvv4wdle5cdpsjgk.jpg" }}
                    style={styles.avatar}
                />
                <Text style={styles.name}>Sultan Alexander Sarumpaet</Text>
                <Text style={styles.email}>No Authentication Mode</Text>
            </View>

            <View style={styles.menu}>
                <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate("Wishlist")}>
                    <MaterialIcons name="favorite" size={22} color={colors.primary} />
                    <Text style={styles.menuText}>Wishlist</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate("RecentlyViewed")}>
                    <MaterialIcons name="history" size={22} color={colors.textSecondary} />
                    <Text style={styles.menuText}>Recently Viewed</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate("About")}>
                    <MaterialIcons name="info" size={22} color={colors.textSecondary} />
                    <Text style={styles.menuText}>About Scentify</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.menuItem} onPress={onLogout}>
                    <MaterialIcons name="logout" size={22} color={colors.textSecondary} />
                    <Text style={styles.menuText}>Logout</Text>
                </TouchableOpacity>
            </View>

        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },

    header: { alignItems: "center", paddingVertical: 28 },
    avatar: {
        width: 100, height: 100, borderRadius: 50,
        borderWidth: 3, borderColor: colors.primary
    },
    name: { color: colors.textPrimary, fontSize: 20, fontWeight: "800", marginTop: 12 },
    email: { color: colors.textSecondary, marginTop: 4 },

    menu: { marginTop: 16, paddingHorizontal: 18 },
    menuItem: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: colors.surface,
        padding: 14,
        borderRadius: 14,
        marginBottom: 12,
    },
    menuText: {
        color: colors.textPrimary,
        marginLeft: 14,
        fontSize: 16,
        fontWeight: "700"
    }
});

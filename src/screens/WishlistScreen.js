import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import colors from "../theme/colors";
import PerfumeCard from "../components/PerfumeCard";
import { getWishlist } from "../utils/wishlistStorage";

export default function WishlistScreen({ navigation }) {
    const [items, setItems] = useState(null);

    useEffect(() => {
        load();
        const unsub = navigation.addListener("focus", load);
        return unsub;
    }, []);

    const load = async () => {
        const d = await getWishlist();
        setItems(d);
    };

    if (!items)
        return (
        <View style={styles.loading}>
            <Text style={{ color: "#777" }}>Loading...</Text>
        </View>
        );

    return (
        <View style={styles.container}>
        {items.length === 0 ? (
            <Text style={styles.empty}>Belum ada yang disimpan.</Text>
        ) : (
            <FlatList
            data={items}
            keyExtractor={(i) => i.id.toString()}
            renderItem={({ item }) => (
                <PerfumeCard
                item={item}
                onPress={() => navigation.navigate("PerfumeDetail", { id: item.id })}
                />
            )}
            contentContainerStyle={{ padding: 16 }}
            />
        )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    empty: {
        color: "#777",
        textAlign: "center",
        marginTop: 60,
        fontSize: 16,
    },
    loading: {
        flex: 1,
        justifyContent: "center",
        backgroundColor: colors.background,
    },
});

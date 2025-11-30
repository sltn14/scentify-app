import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import PerfumeCard from "../components/PerfumeCard";
import { getRecentlyViewed } from "../utils/recentStorage";
import colors from "../theme/colors";

export default function RecentlyViewedScreen({ navigation }) {
    const [items, setItems] = useState([]);

    const load = async () => {
        const data = await getRecentlyViewed();
        setItems(data);
    };

    useEffect(() => {
        load(); // 👈 load pertama kali
        const unsub = navigation.addListener("focus", load);
        return unsub;
    }, []);

    return (
        <View style={styles.container}>
            {items.length === 0 ? (
                <Text style={styles.empty}>Belum ada riwayat parfum.</Text>
            ) : (
                <FlatList
                    data={items}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({ item }) => (
                        <PerfumeCard
                            item={item}
                            onPress={() =>
                                navigation.navigate("PerfumeDetail", { id: item.id })
                            }
                        />
                    )}
                    contentContainerStyle={{ padding: 16 }}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    empty: {
        color: "#777",
        marginTop: 50,
        textAlign: "center",
        fontSize: 16,
    },
});

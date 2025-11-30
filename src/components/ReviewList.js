import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import formatDate from "../utils/formatDate";

export default function ReviewList({ reviews }) {
    if (!reviews?.length)
        return (
            <View style={styles.emptyBox}>
                <Text style={styles.emptyText}>Belum ada review.</Text>
            </View>
        );

    return (
        <ScrollView style={styles.container} nestedScrollEnabled>
            {reviews.map((r) => (
                <View key={r.id} style={styles.card}>
                    <Text style={styles.username}>{r.username}</Text>

                    {/* Star Rating */}
                    <View style={{ flexDirection: "row", marginVertical: 4 }}>
                        {Array.from({ length: 5 }).map((_, i) => (
                            <Text
                                key={i}
                                style={{
                                    color: i < r.rating ? "#E53935" : "#555",
                                    fontSize: 16
                                }}
                            >
                                ★
                            </Text>
                        ))}
                    </View>

                    <Text style={styles.reviewText}>{r.comment || "-"}</Text>
                    <Text style={styles.date}>{formatDate(r.created_at)}</Text>
                </View>
            ))}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { marginTop: 10 },
    card: {
        backgroundColor: "#111",
        padding: 14,
        borderRadius: 12,
        marginBottom: 14,
        borderWidth: 1,
        borderColor: "#222"
    },
    username: { color: "#fff", fontWeight: "700", fontSize: 15 },
    reviewText: {
        color: "#ccc",
        marginTop: 6,
        lineHeight: 20
    },
    date: { color: "#666", fontSize: 12, marginTop: 6 },
    emptyBox: {
        padding: 20,
        backgroundColor: "#111",
        borderRadius: 12,
        marginTop: 10
    },
    emptyText: { color: "#666", textAlign: "center" }
});

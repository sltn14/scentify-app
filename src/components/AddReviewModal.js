import React, { useState } from "react";
import {
    Modal,
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet
} from "react-native";

export default function AddReviewModal({ visible, onClose, onSubmit }) {
    const [username, setUsername] = useState("");
    const [rating, setRating] = useState(0);
    const [review, setReview] = useState("");

    const send = () => {
        if (!username || !rating) return alert("Isi nama & rating dulu!");
        onSubmit({ username, rating, review });
        setUsername("");
        setRating(0);
        setReview("");
    };

    return (
        <Modal visible={visible} transparent animationType="slide">
            <View style={styles.overlay}>
                <View style={styles.modalBox}>
                    <Text style={styles.title}>Tambah Review</Text>

                    <TextInput
                        placeholder="Nama kamu"
                        placeholderTextColor="#777"
                        style={styles.input}
                        value={username}
                        onChangeText={setUsername}
                    />

                    <Text style={styles.label}>Rating</Text>
                    <View style={styles.starRow}>
                        {Array.from({ length: 5 }).map((_, i) => (
                            <TouchableOpacity key={i} onPress={() => setRating(i + 1)}>
                                <Text
                                    style={[
                                        styles.star,
                                        { color: i < rating ? "#E53935" : "#555" }
                                    ]}
                                >
                                    ★
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    <TextInput
                        placeholder="Tulis review..."
                        placeholderTextColor="#777"
                        style={[styles.input, { height: 90 }]}
                        value={review}
                        multiline
                        onChangeText={setReview}
                    />

                    <View style={styles.btnRow}>
                        <TouchableOpacity style={styles.cancel} onPress={onClose}>
                            <Text style={styles.btnText}>Batal</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.submit} onPress={send}>
                            <Text style={styles.btnText}>Kirim</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.8)",
        justifyContent: "center",
        padding: 20
    },
    modalBox: {
        backgroundColor: "#0A0A0A",
        padding: 20,
        borderRadius: 16,
        borderColor: "#222",
        borderWidth: 1
    },
    title: { color: "#fff", fontSize: 18, fontWeight: "800", marginBottom: 16 },
    label: { color: "#ccc", marginTop: 8 },
    input: {
        backgroundColor: "#111",
        color: "#fff",
        padding: 12,
        borderRadius: 10,
        marginTop: 10,
        borderWidth: 1,
        borderColor: "#222"
    },
    starRow: { flexDirection: "row", marginTop: 6 },
    star: { fontSize: 30, marginRight: 6 },
    btnRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 16
    },
    cancel: {
        padding: 12,
        borderRadius: 10,
        backgroundColor: "#444",
        flex: 1,
        marginRight: 8
    },
    submit: {
        padding: 12,
        borderRadius: 10,
        backgroundColor: "#E53935",
        flex: 1,
        marginLeft: 8
    },
    btnText: {
        color: "#fff",
        textAlign: "center",
        fontWeight: "700"
    }
});

// src/screens/PerfumeListScreen.js
import React, { useEffect, useState } from "react";
import {
  View,
  FlatList,
  Text,
  TextInput,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import api from "../api/axios";
import PerfumeCard from "../components/PerfumeCard";
import colors from "../theme/colors";

const { width } = Dimensions.get("window");
const CARD_WIDTH = (width - 48) / 2; // padding + gap

export default function PerfumeListScreen({ navigation, route }) {
    const [perfumes, setPerfumes] = useState([]);
    const [filtered, setFiltered] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [sortMode, setSortMode] = useState(null);

    // read incoming params from navigation (category, brand, q)
    const incomingCategory = route?.params?.category || route?.params?.categoryId || null;
    const incomingBrand = route?.params?.brand || null;
    const incomingQuery = route?.params?.q || null;

    useEffect(() => {
        loadPerfumes();
    }, [incomingCategory, incomingBrand]);

    useEffect(() => {
        applyFilters();
    }, [search, perfumes, sortMode]);

    const buildQuery = () => {
        const params = [];
        if (incomingCategory) params.push(`category=${incomingCategory}`);
        if (incomingBrand) params.push(`brand=${incomingBrand}`);
        if (incomingQuery) params.push(`q=${encodeURIComponent(incomingQuery)}`);
        if (params.length) return `?${params.join("&")}`;
        return "";
    };

    const loadPerfumes = async () => {
        setLoading(true);
        try {
        const q = buildQuery();
        const res = await api.get(`/perfumes${q}`);
        setPerfumes(res.data || []);
        setFiltered(res.data || []);
        } catch (e) {
        console.log("load perfumes", e.message);
        } finally {
        setLoading(false);
        }
    };

    const applyFilters = () => {
        let list = [...perfumes];
        const q = (search || "").trim().toLowerCase();
        if (q) {
        list = list.filter(
            (i) =>
            (i.name || "").toLowerCase().includes(q) ||
            (i.brands?.name || "").toLowerCase().includes(q)
        );
        }

        if (sortMode === "price_asc") list.sort((a,b)=> (Number(a.price)||0)-(Number(b.price)||0));
        if (sortMode === "price_desc") list.sort((a,b)=> (Number(b.price)||0)-(Number(a.price)||0));
        if (sortMode === "rating") list.sort((a,b)=> (Number(b.rating)||0)-(Number(a.rating)||0));
        setFiltered(list);
    };

    const openDetail = (item) => {
        navigation.navigate("PerfumeDetail", { id: item.id });
    };

    if (loading) {
        return (
        <View style={styles.loadingWrap}>
            <ActivityIndicator size="large" color={colors.primary} />
        </View>
        );
    }

    return (
        <View style={styles.container}>
        <View style={styles.toolbar}>
            <TextInput
            placeholder="Search perfume or brand..."
            placeholderTextColor={colors.textSecondary}
            value={search}
            onChangeText={setSearch}
            style={styles.search}
            />
            <TouchableOpacity style={styles.sortBtn} onPress={()=>{
            const modes = [null, "price_asc", "price_desc", "rating"];
            const next = modes[(modes.indexOf(sortMode)+1) % modes.length];
            setSortMode(next);
            }}>
            <Text style={{color:colors.textPrimary}}>Sort</Text>
            <Text style={{color:colors.primary, marginLeft:6}}>{sortMode || "default"}</Text>
            </TouchableOpacity>
        </View>

        <FlatList
            data={filtered}
            keyExtractor={(item) => item.id}
            numColumns={2}
            columnWrapperStyle={{ justifyContent: "space-between", paddingHorizontal: 16, marginTop: 12 }}
            renderItem={({ item }) => (
            <View style={{ width: CARD_WIDTH }}>
                <PerfumeCard item={item} onPress={() => openDetail(item)} />
            </View>
            )}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 120 }}
        />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background, paddingTop: 8 },
    toolbar: { flexDirection: "row", paddingHorizontal: 16, alignItems: "center" },
    search: { flex: 1, backgroundColor: colors.surface, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10, color: colors.textPrimary },
    sortBtn: { marginLeft: 12, padding: 8 },
    loadingWrap: { flex: 1, backgroundColor: colors.background, justifyContent: "center", alignItems: "center" }
});

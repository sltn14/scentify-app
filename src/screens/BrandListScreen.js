import React, { useEffect, useState } from "react";
import { View, FlatList, ActivityIndicator, Text } from "react-native";
import api from "../api/axios";

export default function BrandListScreen({ navigation }) {
    const [brands, setBrands] = useState([]);
    const [loading, setLoading] = useState(true);

    async function fetchBrands() {
        try {
        const res = await api.get("/brands");
        setBrands(res.data || []);
        } catch (e) {
        console.log(e.message);
        } finally {
        setLoading(false);
        }
    }

    useEffect(() => { fetchBrands(); }, []);

    if (loading) return <ActivityIndicator size="large" color="#E53935" style={{ flex:1 }} />;

    return (
        <View style={{ flex:1, backgroundColor:'#0A0A0A', padding:12 }}>
        <FlatList
            data={brands}
            keyExtractor={i => i.id}
            renderItem={({item}) => (
            <Text style={{ color:'#fff', padding:12, backgroundColor:'#121212', marginBottom:8, borderRadius:8 }}>{item.name}</Text>
            )}
        />
        </View>
    );
}

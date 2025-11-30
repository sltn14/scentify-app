import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "@scentify_wishlist_v1";

export async function getWishlist() {
    try {
        const raw = await AsyncStorage.getItem(KEY);
        return raw ? JSON.parse(raw) : [];
    } catch (e) {
        console.error("getWishlist", e);
        return [];
    }
}

export async function isWishlisted(id) {
    const list = await getWishlist();
    return list.some(it => it.id === id);
}

export async function toggleWishlist(item) {
    try {
        const list = await getWishlist();
        const exists = list.some(it => it.id === item.id);
        let next;
        if (exists) {
        next = list.filter(it => it.id !== item.id);
        } else {
        const small = { id: item.id, name: item.name, price: item.price, image_url: item.image_url, brands: item.brands };
        next = [small, ...list];
        }
        await AsyncStorage.setItem(KEY, JSON.stringify(next));
        return !exists;
    } catch (e) {
        console.error("toggleWishlist", e);
        return false;
    }
}

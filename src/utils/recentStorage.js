import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "recently_viewed";

export async function addRecentlyViewed(item) {
    try {
        const json = await AsyncStorage.getItem(KEY);
        let arr = json ? JSON.parse(json) : [];

        // Remove duplicate
        arr = arr.filter(x => x.id !== item.id);

        // Add to top
        arr.unshift(item);

        // Limit 15 items
        arr = arr.slice(0, 15);

        await AsyncStorage.setItem(KEY, JSON.stringify(arr));
        return true;
    } catch (e) {
        console.log("recent error", e.message);
        return false;
    }
}

export async function getRecentlyViewed() {
    try {
        const json = await AsyncStorage.getItem(KEY);
        return json ? JSON.parse(json) : [];
    } catch (e) {
        return [];
    }
}

export async function clearRecently() {
    await AsyncStorage.removeItem(KEY);
}

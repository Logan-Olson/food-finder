import { View, Text, ScrollView, Pressable } from "react-native";
import * as SQLite from "expo-sqlite";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { useState, useCallback } from "react";

const db = SQLite.openDatabaseSync("favorites.db");

export default function FavoritesScreen() {
    const [favorites, setFavorites] = useState<any[]>([]);
    const navigation = useNavigation<any>();

    useFocusEffect(
        useCallback(() => {
            const rows = db.getAllSync("SELECT * FROM favorites;");
            setFavorites(rows);
        }, [])
    );

    return (
        <ScrollView style={{ padding: 20 }}>
        <Text style={{ fontSize: 28, fontWeight: "bold", marginBottom: 20 }}>
            Favorites
        </Text>

        {favorites.length === 0 && <Text>No favorites yet.</Text>}

        {favorites.map((place) => (
        <Pressable key={place.id} onPress={() => navigation.navigate("Details", { place: {id: place.id, lat: place.lat, lon: place.lon,
                tags: {name: place.name, amenity: place.amenity,},},})}
                style={{padding: 12, borderWidth: 1, borderColor: "#ccc", borderRadius: 8, marginBottom: 15,}}>
            <Text style={{ fontSize: 18, fontWeight: "bold" }}>
                {place.name}
            </Text>

            <Text>Type: {place.amenity}</Text>

            <Pressable onPress={() => { db.runSync("DELETE FROM favorites WHERE id = ?;", [place.id]);
                setFavorites(db.getAllSync("SELECT * FROM favorites;"));}}>
            <Text style={{ color: "red", marginTop: 10 }}>Remove</Text>
            </Pressable>
        </Pressable>
        ))}
        </ScrollView>
    );
}

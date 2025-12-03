import { View, Text, ScrollView, Pressable, Alert } from 'react-native';
import { useRoute } from '@react-navigation/native';
import { useState, useEffect } from 'react';
import * as SQLite from "expo-sqlite";

const db = SQLite.openDatabaseSync("favorites.db");

export default function DetailScreen() {
    const route = useRoute();
    const { place } = route.params as any;

    const [favorite, setFavorite] = useState(false);

    function checkFavorite() {
        const rows = db.getAllSync("SELECT id FROM favorites WHERE id = ?;", [place.id]);
        return rows.length > 0;
    }

    function addFavorite() {
        db.runSync(
            `INSERT OR REPLACE INTO favorites (id, name, amenity, lat, lon)
            VALUES (?, ?, ?, ?, ?);`,
        [place.id, place.tags?.name || "Unnamed Place", place.tags?.amenity || "unknown", place.lat, place.lon,]
        );
    }

    function removeFavorite() {
        db.runSync(`DELETE FROM favorites WHERE id = ?;`, [place.id]);
    }

    function handleFavoritePress() {
        if (favorite) {
            removeFavorite();
            setFavorite(false);
            Alert.alert("Removed", "This place was removed from favorites.");
        } else {
            addFavorite();
            setFavorite(true);
            Alert.alert("Saved", "This place was added to your favorites!");
        }
    }


    useEffect(() => {
        setFavorite(checkFavorite());
    }, []);

    const name = place.tags?.name || "Unnamed Place";
    const type = place.tags?.amenity || "Unknown";
    const street = place.tags?.["addr:street"];
    const city = place.tags?.["addr:city"];
    const state = place.tags?.["addr:state"];
    const postcode = place.tags?.["addr:postcode"];

    return (
        <ScrollView style={{ padding: 20 }}>


        <Text style={{ fontSize: 28, fontWeight: '700', marginBottom: 5 }}>
            {name}
        </Text>

        <Text style={{ fontSize: 18, color: '#444', marginBottom: 20 }}>
            {type}
        </Text>


        <Pressable
            onPress={handleFavoritePress}
            style={{paddingVertical: 12, paddingHorizontal: 20, backgroundColor: favorite ? "#666" : "#bf1c16", borderRadius: 8, marginBottom: 25,}}>
        <Text style={{ color: "#fff", fontSize: 18, fontWeight: "600", textAlign: "center" }}>
            {favorite ? "Remove from Favorites" : "Add to Favorites"}
        </Text>
        </Pressable>


        <View style={{ marginBottom: 25 }}>
        <Text style={{ fontSize: 20, fontWeight: '600', marginBottom: 10 }}>
            Address
        </Text>

        {street && <Text style={{ fontSize: 16 }}>{street}</Text>}
        {city && <Text style={{ fontSize: 16 }}>{city}</Text>}
        {state && <Text style={{ fontSize: 16 }}>{state}</Text>}
        {postcode && <Text style={{ fontSize: 16 }}>{postcode}</Text>}

        {!street && !city && !state && !postcode && (
        <Text style={{ fontSize: 16 }}>No address available.</Text>
        )}
        </View>


        <View style={{ marginBottom: 25 }}>
        <Text style={{ fontSize: 20, fontWeight: '600', marginBottom: 10 }}>
            Location Details
        </Text>

        <Text style={{ fontSize: 16 }}>OSM ID: {place.id}</Text>
        <Text style={{ fontSize: 16 }}>Latitude: {place.lat}</Text>
        <Text style={{ fontSize: 16 }}>Longitude: {place.lon}</Text>
        </View>

        <View style={{ marginBottom: 25 }}>
        <Text style={{ fontSize: 20, fontWeight: '600', marginBottom: 10 }}>
            All Tags
        </Text>

        {Object.entries(place.tags || {}).map(([key, value]) => (
        <Text key={key} style={{ fontSize: 16 }}>
        {key}: {String(value)}
        </Text>
        ))}
        </View>
        </ScrollView>
    );
}

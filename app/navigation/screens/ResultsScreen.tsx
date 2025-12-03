import { useRoute } from '@react-navigation/native';
import { useState, useEffect } from 'react';
import {View, Text, ScrollView, Pressable, ActivityIndicator} from 'react-native';
import { useNavigation } from '@react-navigation/native';


export default function ResultsScreen() {
    const route = useRoute();
    const {latitude, longitude} = route.params as any;
    const Navigation = useNavigation<any>();

    const [places, setPlaces] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!latitude || !longitude) return;

    const q = `[out:json];
    (node["amenity"="restaurant"](around:2000, ${latitude}, ${longitude});
    node["amenity"="cafe"](around:2000, ${latitude}, ${longitude});
    node["amenity"="fast_food"](around:2000, ${latitude}, ${longitude});
    );
    out center;`;

    fetch("https://overpass-api.de/api/interpreter?data=" + encodeURIComponent(q))
      .then((res) => res.json())
      .then((json) => setPlaces(json.elements || []))
      .catch((err) => console.error("API error:", err))
      .finally(() => setLoading(false));
  }, [latitude, longitude]);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#bf1c16" />
        <Text style={{ marginTop: 15, fontSize: 16 }}>Loading nearby places...</Text>
      </View>
    );
  }



    return ( 
        <ScrollView style= {{padding: 20}}>
            <Text style= {{fontSize: 24, marginBottom: 20}}>
            Nearby Places
            </Text>

            {places.map((p) => (
                <Pressable key={p.id} onPress={() => Navigation.navigate("Details", {place: p})}
                style = {{padding: 15, marginBottom: 15, borderWidth: 1, borderColor: '#ccc', borderRadius: 8,}}>
                    <Text style = {{fontSize: 18, fontWeight: 'bold'}}>
                        {p.tags?.name || "Unnamed Place"}
                    </Text>

                    <Text>Type: {p.tags?.amenity}</Text>

                    {p.tags?.["addr:street"] && (<Text>Address: {p.tags?.["addr:street"]} </Text>)}

                </Pressable>
            ))}

            {places.length === 0 && (
                <Text>No places found</Text>
            )}
            </ScrollView>
    );
}

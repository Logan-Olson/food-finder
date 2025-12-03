import {View, Text, Pressable, Alert} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import * as Location from 'expo-location';


export default function HomeScreen(){
   const Navigation = useNavigation<any>();

    async function handleFindFood(){
        try{
            let {status} = await Location.requestForegroundPermissionsAsync();

            if (status !== 'granted'){
                Alert.alert("Permission Required", "Location Permission is Required to Find Food Near You");
                return;
            }

            let location = await Location.getCurrentPositionAsync({});
            const {latitude, longitude} = location.coords;

            Navigation.navigate("Results", {latitude, longitude});
        } catch (error){
            Alert.alert("Error", "Could Not Get Your Location");
            console.log(error);
        }
    }


   return(
       <View style={{flex: 1, justifyContent: "center", alignItems: "center", paddingHorizontal: 20, backgroundColor: "#fff"}}>
           <Text style={{fontSize: 32, fontWeight: "bold", marginBottom: 10}}>
            Food Finder</Text>

            <Text style={{fontSize: 16, color: "#666", textAlign: "center", marginBottom: 40}}>
                Discover Places To Eat Near You
            </Text>

            <Pressable onPress={handleFindFood}
            style={{backgroundColor: "#bf1c16ff", paddingVertical: 14, paddingHorizontal: 30, borderRadius: 10, marginBottom: 20,}}>
                <Text style={{color:"#fff", fontSize: 18, fontWeight: "600"}}>
                    Find Food Near Me
                </Text>
            </Pressable>


            <Pressable onPress={() => Navigation.navigate("Favorites" as never)}
            style={{paddingVertical: 10, paddingHorizontal: 20, borderRadius: 8, marginBottom: 15, borderColor: "#ccc",}}>
                <Text style={{fontSize: 16}}>
                    Favorites
                </Text>
            </Pressable>


            <Pressable onPress={() => Navigation.navigate("About" as never)}
            style={{paddingVertical: 10, paddingHorizontal: 20, borderRadius: 8, borderWidth: 1, borderColor: "#ccc",}}>
                <Text style={{fontSize: 16}}>
                    About
                </Text>
            </Pressable>
       </View>
   );
}


import {View, Text, ScrollView} from 'react-native';

export default function AboutScreen() {
    return ( 
        <ScrollView style = {{ padding: 20}}>
            <Text style={{fontSize: 32, fontWeight: 'bold', marginBottom: 15, textAlign: 'center'}}>About Food Finder</Text>
       

        <Text style={{fontSize:16, marginBottom:15, textAlign: 'center'}}> 
                Food Finder is a React Native Expo App designed to help you find your next meal.
                It searches the Overpass API for resturaunts, fast food and cafes within 2 km of your current location
                Why choose Food Finder? Other apps like Google Maps can be too overwhelming. There are too many options,
                and the filters are unreliable. Other options like Yelp require accounts and have ads. Not to mention 
                companies pay Yelp to promote their business over there competetors. Food Finder has none of that.

        </Text>

         </ScrollView>
    );
}
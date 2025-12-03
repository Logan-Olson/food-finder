import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './screens/HomeScreen';
import ResultsScreen from './screens/ResultsScreen';
import DetailScreen from './screens/DetailScreen';
import FavoritesScreen from './screens/FavoritesScreen';
import AboutScreen from './screens/AboutScreen';

const Stack = createNativeStackNavigator();

export default function Navigation(){
    return(
        <NavigationContainer>
            <Stack.Navigator>
                <Stack.Screen name = "Home" component={HomeScreen}/>
                <Stack.Screen name = "Results" component={ResultsScreen as any}/>
                <Stack.Screen name = "Details" component={DetailScreen}/>
                <Stack.Screen name = "Favorites" component={FavoritesScreen}/>
                <Stack.Screen name = "About" component={AboutScreen}/>

            </Stack.Navigator>
        </NavigationContainer>

    );
}

import "../global.css"
import {Tabs} from "expo-router"
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import {useEffect} from 'react';
import "../assets/fonts/jura-Regular.ttf"
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Entypo from '@expo/vector-icons/Entypo';


export default function Layout() {
 
   const [loaded, error] = useFonts({
    'jura': require('../assets/fonts/jura-Regular.ttf'),
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

 
  return (
    

    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#9715FA",
        tabBarInactiveTintColor: "#3F2963",
        tabBarStyle: {
          borderTopWidth: 0,
          backgroundColor: "#1E2028",
          height: 100,
          paddingBottom: 5,
          paddingTop: 5,
        },
        tabBarLabelStyle: {
          fontSize: 12,
        },
      }}
    >
      <Tabs.Screen name="index"  options={{tabBarLabel:"notes",tabBarIcon:({size, color})=> (<MaterialIcons name="notes" size={size} color={color} /> )}}   ></Tabs.Screen>
      <Tabs.Screen name="boards"  options={{tabBarLabel:"boards",tabBarIcon:({size, color})=> (<Entypo name="images" size={size} color={color} />)}}  ></Tabs.Screen>
      <Tabs.Screen name="tasks"  options={{ tabBarLabel:"tasks"   ,tabBarIcon:({size, color})=> (<FontAwesome5 name="tasks" size={size} color={color} />)}} ></Tabs.Screen>


     </Tabs>  
     
    
    );
}   
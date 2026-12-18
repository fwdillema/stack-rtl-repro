import React, { createContext, useContext, useState } from 'react';
import { Button, Text, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

const Stack = createStackNavigator();
const Demo = createContext(null);
const cards = { ltr: { direction: 'ltr' }, rtl: { direction: 'rtl' } };

export default function App() {
  const [direction, setDirection] = useState('ltr');
  const [workaround, setWorkaround] = useState(false);

  return (
    <Demo.Provider value={{ direction, setDirection, workaround, setWorkaround }}>
      <GestureHandlerRootView style={{ flex: 1, direction }}>
        <NavigationContainer direction={direction}>
          <Stack.Navigator
            screenOptions={workaround ? { cardStyle: cards[direction] } : undefined}
          >
            <Stack.Screen name="Home" component={Home} />
            <Stack.Screen name="Settings" component={Settings} />
            <Stack.Screen name="Language" component={Language} />
          </Stack.Navigator>
        </NavigationContainer>
      </GestureHandlerRootView>
    </Demo.Provider>
  );
}

function Home({ navigation }) {
  const { workaround, setWorkaround } = useContext(Demo);
  return (
    <View style={{ paddingTop: 40, gap: 24 }}>
      <Button title="Open settings" onPress={() => navigation.push('Settings')} />
      <Button
        title={workaround ? 'Disable workaround' : 'Enable workaround'}
        onPress={() => setWorkaround(!workaround)}
      />
    </View>
  );
}

function Settings({ navigation }) {
  const { direction, workaround } = useContext(Demo);
  return (
    <View style={{
      flex: 1, backgroundColor: 'white', paddingTop: 40, gap: 24,
      borderLeftWidth: 6, borderRightWidth: 6, borderColor: '#008678',
    }}>
      <Text style={{ textAlign: 'center', fontSize: 20 }}>
        {direction.toUpperCase()} · Workaround {workaround ? 'on' : 'off'}
      </Text>
      <Button title="Choose language" onPress={() => navigation.push('Language')} />
      <Button title="Home" onPress={() => navigation.goBack()} />
    </View>
  );
}

function Language({ navigation }) {
  const { direction, setDirection } = useContext(Demo);
  return (
    <View style={{ paddingTop: 40, gap: 24 }}>
      <Button
        title={direction === 'ltr' ? 'Switch to RTL' : 'Switch to LTR'}
        onPress={() => setDirection(direction === 'ltr' ? 'rtl' : 'ltr')}
      />
      <Button title="Return to settings" onPress={() => navigation.goBack()} />
    </View>
  );
}


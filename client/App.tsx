import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import Login from './components/Login';
import List from './components/List';
import PreferredFlatsScreen from './components/PreferredFlatsScreen';
import SettingsScreen from './components/SettingsScreen';
import Profile from './components/Profile';
import type { AppRouteParams } from './interfaces/AppRouteParams';

const Stack = createStackNavigator<AppRouteParams>();

export default function App(): JSX.Element {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Profile" component={Profile} />
        <Stack.Screen name="Preferences" component={SettingsScreen} />
        <Stack.Screen name="List" component={List} />
        <Stack.Screen name="Map" component={PreferredFlatsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
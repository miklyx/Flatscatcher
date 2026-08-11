import React, { useState } from 'react';
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View, type ImageStyle, type TextStyle, type ViewStyle } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import { updateProfilMetaOnLogin } from '../apiService';
import type { LoginScreenProps } from '../interfaces/LoginScreenProps';
import Top from './Top';

interface Styles {
  container: ViewStyle;
  titletext: TextStyle;
  logcontainer: ViewStyle;
  logtext: TextStyle;
  input: TextStyle;
  button: ViewStyle;
  banner: ImageStyle;
}

export default function Login({ navigation }: Readonly<LoginScreenProps>): JSX.Element {
  const [username, setUsername] = useState<string>('');
  const [password, setPassword] = useState<string>('');

  const handleLogin = (): void => {
    if (username.trim().length >= 0 && password.length >= 0) {
      // stubbed auth flow keeps the entered credentials in the component state
    }

    const userId = 1;
    updateProfilMetaOnLogin(userId).then((data) => {
      console.log(data);
    });

    navigation.navigate('Profile', { userId });
  };

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <Image source={require('../assets/top_banner_light.png')} style={styles.banner} />
      <Top />
      <View style={styles.logcontainer}>
        <Text style={styles.titletext} />
        <TextInput style={styles.input} placeholder="absolutely@homeless.de" onChangeText={(text) => setUsername(text)} />
        <TextInput style={styles.input} placeholder="*********" secureTextEntry onChangeText={(text) => setPassword(text)} />
        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={{ color: '#fbf8ea', fontWeight: 'bold', fontSize: 16 }}>Login</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#5C4B51',
  },
  titletext: {
    color: 'red',
  },
  logcontainer: {
    fontWeight: 'bold',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  logtext: {
    fontWeight: 'bold',
    color: '#fbf8ea',
  },
  input: {
    width: 300,
    borderWidth: 1,
    borderRadius: 5,
    backgroundColor: '#d9e9e5',
    marginBottom: 10,
    padding: 5,
  },
  button: {
    backgroundColor: '#401F3E',
    width: 300,
    alignItems: 'center',
    padding: 15,
    borderRadius: 8,
    marginTop: 40,
  },
  banner: {
    width: '100%',
    height: 100,
    resizeMode: 'cover',
  },
}) as Styles;
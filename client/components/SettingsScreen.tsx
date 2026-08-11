import React, { useState } from 'react';
import { Image, KeyboardAvoidingView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, type ImageStyle, type TextStyle, type ViewStyle } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import { updateProfile, updateProfileMeta } from '../apiService';
import type { SettingsScreenProps } from '../interfaces/SettingsScreenProps';

interface Styles {
  container: ViewStyle;
  profile: ViewStyle;
  preferences: ViewStyle;
  updateBlock: ViewStyle;
  updateText: TextStyle;
  input: TextStyle;
  prefBlock: ViewStyle;
  prefText: TextStyle;
  banner: ImageStyle;
}

export default function SettingsScreen(props: Readonly<SettingsScreenProps>): JSX.Element {
  const { route } = props;
  const { userData, userPreferences } = route.params;
  const [updatedUserName, setUpdatedUserName] = useState<string>(userData?.first_name ?? '');
  const [updatedUserLName, setUpdatedUserLName] = useState<string>(userData?.last_name ?? '');
  const [updatedUserPhone, setUpdatedUserPhone] = useState<string>(userData?.phone ?? '');
  const [updatedMaxPrice, setUpdatedMaxPrice] = useState<number | string>(userPreferences?.price_max ?? '');
  const [updatedMinSize, setUpdatedMinSize] = useState<number | string>(userPreferences?.size_min ?? '');
  const [updatedDistrict, setUpdatedDistrict] = useState<string>(userPreferences?.district ?? '');

  const handleUpdateUser = (): void => {
    if (!userData) return;

    updateProfile(updatedUserName, updatedUserLName, updatedUserPhone, userData.id);
    updateProfileMeta(updatedMaxPrice, updatedMinSize, updatedDistrict, userData.id);
  };

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
      <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
        <View style={styles.container}>
          <View>
            <StatusBar style="auto" />
            <Image source={require('../assets/top_banner_light.png')} style={styles.banner} />
          </View>
          <View style={styles.profile}>
            <Text style={{ color: '#fbf8ea', margin: 15, fontSize: 20, fontWeight: 'bold' }}>Edit profile</Text>
            <TextInput style={styles.input} value={updatedUserName} onChangeText={(text) => setUpdatedUserName(text)} />
            <TextInput style={styles.input} value={updatedUserLName} onChangeText={(text) => setUpdatedUserLName(text)} />
            <TextInput style={styles.input} value={updatedUserPhone} onChangeText={(text) => setUpdatedUserPhone(text)} />
            <View style={styles.updateBlock}>
              <TouchableOpacity onPress={handleUpdateUser}>
                <Text style={styles.updateText}>Update</Text>
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles.preferences}>
            <Text style={{ color: '#fbf8ea', margin: 15, fontSize: 20, fontWeight: 'bold' }}>Edit flat preferences</Text>
            <TextInput style={styles.input} value={updatedDistrict} onChangeText={(text) => setUpdatedDistrict(text)} />
            <TextInput style={styles.input} value={String(updatedMaxPrice)} onChangeText={(text) => setUpdatedMaxPrice(text)} />
            <TextInput style={styles.input} value={String(updatedMinSize)} onChangeText={(text) => setUpdatedMinSize(text)} />
          </View>
        </View>
      </KeyboardAvoidingView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 30,
    backgroundColor: '#759AAB',
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
  },
  profile: {
    flex: 1,
    backgroundColor: '#401F3E',
    padding: 0,
    justifyContent: 'flex-start',
    alignItems: 'center',
    height: 200,
  },
  preferences: {
    flex: 1,
    backgroundColor: '#5C4B51',
    padding: 0,
    justifyContent: 'flex-start',
    alignItems: 'center',
    height: 200,
  },
  updateBlock: {
    backgroundColor: '#fbf8ea',
    borderRadius: 10,
    padding: 15,
    alignItems: 'center',
    margin: 15,
    marginTop: 30,
    width: 150,
  },
  updateText: {
    fontWeight: 'bold',
    fontSize: 20,
    color: '#401F3E',
  },
  input: {
    width: 300,
    height: 40,
    backgroundColor: 'white',
    marginBottom: 10,
    padding: 5,
  },
  prefBlock: {
    backgroundColor: '#FAF2A1',
    borderRadius: 10,
    padding: 15,
    alignItems: 'center',
    margin: 15,
    width: 150,
  },
  prefText: {
    fontWeight: 'bold',
    fontSize: 20,
    color: '#401F3E',
  },
  banner: {
    width: '100%',
    height: 100,
    resizeMode: 'cover',
  },
}) as Styles;
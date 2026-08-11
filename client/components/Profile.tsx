import React, { useEffect, useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View, type ImageStyle, type TextStyle, type ViewStyle } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import moment from 'moment';

import { getPreferences, getStats, onLogin } from '../apiService';
import type { ProfileProps } from '../interfaces/ProfileProps';
import type { UserData } from '../interfaces/UserData';
import type { UserPreferences } from '../interfaces/UserPreferences';
import type { UserStats } from '../interfaces/UserStats';

interface Styles {
  container: ViewStyle;
  statsContainer: ViewStyle;
  stats: ViewStyle;
  statBlock: ViewStyle;
  searchContainer: ViewStyle;
  searchBlock: ViewStyle;
  searchText: TextStyle;
  banner: ImageStyle;
  textProfileBlock: TextStyle;
  lastvisit: ViewStyle;
  lastvisitdata: TextStyle;
  otherstats: ViewStyle;
  title: TextStyle;
  search: ViewStyle;
}

export default function Profile(props: Readonly<ProfileProps>): JSX.Element {
  const { route, navigation } = props;
  const [userData, setUserData] = useState<UserData | null>(null);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [userStats, setUserStats] = useState<UserStats | null>(null);
  const [userPreferences, setUserPreferences] = useState<UserPreferences | null>(null);
  const { userId } = route.params;

  const handleSearch = (): void => {
    if (!userData) return;
    navigation.navigate('List', { userId, userData });
  };

  const handleMap = (): void => {
    if (!userData) return;
    navigation.navigate('Map', { userId, userData });
  };

  const handlePreferences = (): void => {
    navigation.navigate('Preferences', { userId, userData, userStats, userPreferences });
  };

  useEffect(() => {
    onLogin(userId).then((data) => {
      setUserData(data ?? null);
      setIsLoaded(true);
    });

    getStats(userId).then((data) => {
      setUserStats(data ?? null);
    });
    getPreferences(userId).then((data) => {
      setUserPreferences(data ?? null);
    });
  }, [userId]);

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <Image source={require('../assets/top_banner_light.png')} style={styles.banner} />
      <View style={styles.statsContainer}>
        <View style={styles.stats}>
          <TouchableOpacity style={styles.statBlock} onPress={handlePreferences}>
            <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}>
              {isLoaded && userData ? <Image source={{ uri: userData.pic_url ?? undefined }} style={{ width: 60, height: 120, marginTop: -20, marginLeft: 0 }} /> : null}
              <View>
                <Text style={styles.textProfileBlock}>Update</Text>
                <Text style={styles.textProfileBlock}>Profile</Text>
              </View>
            </View>
          </TouchableOpacity>
          <View style={styles.statBlock}>
            {userStats ? (
              <View>
                <View style={styles.lastvisit}>
                  <Text style={{ fontWeight: 'bold', marginTop: 2, color: '#7b656d' }}> Last visit:</Text>
                  <Text style={styles.lastvisitdata}>
                    {userStats.lastvisit ? moment(userStats.lastvisit).format('h:mm a, Do MMMM YYYY') : ''}
                  </Text>
                  <Text style={{ borderStyle: 'solid' }}> </Text>
                </View>
                <View style={styles.otherstats}>
                  <Text>
                    <Text style={{ fontWeight: 'bold', marginTop: 0, color: '#7b656d' }}> Total: </Text>
                    <Text style={{ textAlign: 'right' }}>{userStats.all}</Text>
                  </Text>
                  <Text>
                    <Text style={{ fontWeight: 'bold', marginTop: 0, color: '#7b656d' }}> New: </Text>
                    <Text>{userStats.new}</Text>
                  </Text>
                  <Text>
                    <Text style={{ fontWeight: 'bold', marginTop: 0, color: '#7b656d' }}> Appied: </Text>
                    <Text>{userStats.applied}</Text>
                  </Text>
                </View>
              </View>
            ) : null}
          </View>
        </View>
      </View>

      <View style={styles.searchContainer}>
        <View style={styles.searchBlock}>
          <TouchableOpacity onPress={handleMap}>
            <Text style={styles.searchText}>Your matched flats on map</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.searchBlock}>
          <TouchableOpacity onPress={handleSearch}>
            <Text style={styles.searchText}>List of all flats</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#5C4B51',
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
  },
  title: {
    fontWeight: 'bold',
    color: '#fbf8ea',
    fontSize: 28,
    marginBottom: 20,
  },
  statsContainer: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    height: 200,
    width: 450,
    marginTop: 20,
  },
  stats: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-start',
    width: '100%',
    backgroundColor: '#401F3E',
  },
  statBlock: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    height: 150,
    maxHeight: 150,
    width: 150,
    maxWidth: 150,
    backgroundColor: '#fbf8ea',
    marginTop: 20,
    borderRadius: 35,
    padding: 15,
  },
  search: {
    flex: 1,
    width: 300,
    height: 100,
    backgroundColor: 'rgb(10,200,255)',
    padding: 10,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  searchContainer: {
    flexDirection: 'column',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginVertical: 20,
  },
  searchBlock: {
    backgroundColor: '#401F3E',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
    margin: 15,
    width: 350,
  },
  searchText: {
    fontWeight: 'bold',
    fontSize: 20,
    marginTop: 0,
    color: '#fbf8ea',
  },
  banner: {
    width: '100%',
    height: 100,
    resizeMode: 'cover',
  },
  textProfileBlock: {
    fontWeight: 'bold',
    alignSelf: 'center',
    color: '#7b656d',
  },
  lastvisit: {
    alignItems: 'center',
  },
  lastvisitdata: {
    textAlign: 'center',
  },
  otherstats: {
    alignItems: 'center',
  },
}) as Styles;
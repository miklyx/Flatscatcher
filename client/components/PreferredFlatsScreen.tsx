import React, { useEffect, useState } from 'react';
import { Linking, StyleSheet, Text, TouchableOpacity, View, type TextStyle, type ViewStyle } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

import { applyTo, getFlats } from '../apiService';
import type { Flat } from '../interfaces/Flat';
import type { PreferredFlatsScreenProps } from '../interfaces/PreferredFlatsScreenProps';

interface Styles {
  container: ViewStyle;
  preferredFlat: ViewStyle;
  loadMoreButton: ViewStyle;
  loadMoreText: TextStyle;
  map: ViewStyle;
}

export default function PreferredFlatsScreen(props: Readonly<PreferredFlatsScreenProps>): JSX.Element {
  const { route } = props;
  const { userData } = route.params;
  const [flats, setFlats] = useState<Flat[]>([]);
  const [visibleFlats, setVisibleFlats] = useState<number>(15);
  const [selectedFlat, setSelectedFlat] = useState<Flat | null>(null);

  useEffect(() => {
    getFlats().then((res) => {
      if (res) {
        setFlats(res);
      }
    });
  }, []);

  const loadMore = (): void => {
    setVisibleFlats((prevVisibleFlats) => prevVisibleFlats + 10);
  };

  const handleMarkerPress = (flat: Flat): void => {
    if (!selectedFlat) setSelectedFlat(flat);
    else setSelectedFlat(null);
  };

  const handleApply = (flat: Flat): void => {
    if (!userData) return;

    applyTo(flat.id, userData.id)
      .then((res) => {
        const updatedFlats = flats.map((item) => {
          if (item.id === flat.id) {
            return { ...item, applied: true };
          }
          return item;
        });
        setFlats(updatedFlats);

        console.log(res);
      })
      .catch((error) => {
        console.error('Error applying:', error);
      });

    Linking.openURL('https://www.immobilienscout24.de/')
      .then(() => {
        alert('Applied and opened the link!');
      })
      .catch((error) => {
        console.error('Error opening the link:', error);
        alert('Applied, but there was an error opening the link.');
      });
  };

  const filteredFlats = flats.filter((flat) => Boolean(flat.preferred) && flat.longitude != null && flat.latitude != null);

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: 52.498570832573186,
          longitude: 13.406639494389717,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
      >
        {filteredFlats.slice(0, visibleFlats).map((flat) => (
          <Marker
            key={`flat-${flat.id}`}
            coordinate={{ latitude: Number(flat.longitude), longitude: Number(flat.latitude) }}
            title={flat.title ?? ''}
            description={'Price: ' + flat.price + ', Address: ' + flat.fulladr}
            onPress={() => handleMarkerPress(flat)}
          />
        ))}
      </MapView>

      {visibleFlats < flats.length && (
        <TouchableOpacity style={styles.loadMoreButton} onPress={loadMore}>
          <Text style={styles.loadMoreText}>Load more flats by your taste...</Text>
        </TouchableOpacity>
      )}

      {selectedFlat && (
        <View style={styles.preferredFlat}>
          <Text style={{ color: '#401F3E', fontStyle: 'italic', marginBottom: 10 }}>{selectedFlat.title}</Text>
          <Text>{selectedFlat.price} €</Text>
          <Text>{selectedFlat.size} m2</Text>
          <Text>{selectedFlat.address}</Text>

          {!selectedFlat.applied ? (
            <TouchableOpacity style={styles.loadMoreButton} onPress={() => handleApply(selectedFlat)}>
              <Text style={{ fontWeight: 'bold', color: '#401F3E', textAlign: 'right' }}>Apply to flat</Text>
            </TouchableOpacity>
          ) : (
            <Text style={{ fontWeight: '300', color: '#401F3E', textAlign: 'right' }}>Applied</Text>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#5C4B51',
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
    margin: 0,
  },
  preferredFlat: {
    backgroundColor: '#d9e9e5',
    borderWidth: 5,
    borderColor: '#401F3E',
    borderRadius: 5,
    padding: 10,
    marginVertical: 10,
    marginHorizontal: 15,
  },
  loadMoreButton: {
    alignSelf: 'center',
  },
  loadMoreText: {
    textAlign: 'center',
    fontWeight: 'bold',
    color: '#d9e9e5',
    marginTop: 10,
    marginBottom: 30,
  },
  map: {
    width: 400,
    height: 500,
    alignSelf: 'center',
  },
}) as Styles;
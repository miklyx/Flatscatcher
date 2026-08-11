import React, { useEffect, useState } from 'react';
import { Image, Linking, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, type ImageStyle, type TextStyle, type ViewStyle } from 'react-native';

import { applyTo, getFlats } from '../apiService';
import type { Flat } from '../interfaces/Flat';
import type { ListProps } from '../interfaces/ListProps';

interface Styles {
  container: ViewStyle;
  profile: TextStyle;
  flatBlockWrapper: ViewStyle;
  flatBlock: ViewStyle;
  preferredFlat: ViewStyle;
  loadMoreButton: ViewStyle;
  loadMoreText: TextStyle;
  headerButtons: ViewStyle;
  headerButton: TextStyle;
  searchBlock: ViewStyle;
  input: TextStyle;
  banner: ImageStyle;
  checkboxContainer: ViewStyle;
  checkboxLabel: TextStyle;
  sortLabel: TextStyle;
  sortButtonText: TextStyle;
  activeSortButtonText: TextStyle;
  circleInit: ViewStyle;
  circleActive: ViewStyle;
  sortBlock: ViewStyle;
}

type SortOrder = 'default' | 'ascending' | 'descending';

export default function List(props: Readonly<ListProps>): JSX.Element {
  const { route } = props;
  const { userData } = route.params;
  const [flats, setFlats] = useState<Flat[]>([]);
  const [visibleFlats, setVisibleFlats] = useState<number>(30);
  const [showSearchBlock, setShowSearchBlock] = useState<boolean>(false);
  const [showSortBlock, setShowSortBlock] = useState<boolean>(false);
  const [sortOrder, setSortOrder] = useState<SortOrder>('default');
  const [searchDistrict, setSearchDistrict] = useState<string>('');
  const [searchPrice, setSearchPrice] = useState<string>('');
  const [searchArea, setSearchArea] = useState<string>('');
  const [searchPreferred, setSearchPreferred] = useState<boolean>(false);

  useEffect(() => {
    getFlats().then((res) => {
      if (res) {
        setFlats(res);
      }
    });
  }, []);

  const loadMore = (): void => {
    setVisibleFlats((prevVisibleFlats) => prevVisibleFlats + 30);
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
        console.log('Applied and opened the link!');
      })
      .catch((error) => {
        console.error('Error opening the link:', error);
        console.log('Applied, but there was an error opening the link.');
      });
  };

  const handleSearch = (): void => {
    setShowSearchBlock(!showSearchBlock);
  };

  const handleSort = (): void => {
    setShowSortBlock(!showSortBlock);
  };

  const filteredFlats = flats.filter((flat) => {
    const districtMatch = searchDistrict === '' || (flat.address ?? '').toLowerCase().includes(searchDistrict.toLowerCase());
    const priceMatch = searchPrice === '' || String(flat.price ?? '').includes(searchPrice);
    const areaMatch = searchArea === '' || String(flat.size ?? '').includes(searchArea);
    const preferredMatch = !searchPreferred || flat.preferred;

    return (districtMatch || priceMatch || areaMatch) && preferredMatch;
  });

  const sortedFlats = (items: Flat[]): Flat[] => {
    const copy = [...items];

    if (sortOrder === 'default') return copy;

    return copy.sort((a, b) => {
      const leftPrice = Number(a.price ?? 0);
      const rightPrice = Number(b.price ?? 0);
      return sortOrder === 'ascending' ? leftPrice - rightPrice : rightPrice - leftPrice;
    });
  };

  return (
    <View style={styles.container}>
      <View>
        <Image source={require('../assets/top_banner_light.png')} style={styles.banner} />
      </View>

      <View style={styles.headerButtons}>
        <TouchableOpacity onPress={handleSearch}>
          <Text style={styles.headerButton}>Search</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={handleSort}>
          <Text style={styles.headerButton}>Sort</Text>
        </TouchableOpacity>
      </View>

      {showSearchBlock && (
        <View style={styles.searchBlock}>
          <TextInput style={styles.input} placeholder="Enter beloved district" value={searchDistrict} onChangeText={(text) => setSearchDistrict(text)} />
          <TextInput style={styles.input} placeholder="Your maximum Price" value={String(searchPrice)} onChangeText={(text) => setSearchPrice(text)} />
          <TextInput style={styles.input} placeholder="Your minimum size of apartment" value={String(searchArea)} onChangeText={(text) => setSearchArea(text)} />

          <View style={styles.checkboxContainer}>
            {!searchPreferred ? (
              <TouchableOpacity onPress={() => setSearchPreferred(!searchPreferred)}>
                <Text style={styles.checkboxLabel}>Show Preferred only</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity onPress={() => setSearchPreferred(!searchPreferred)}>
                <Text style={styles.checkboxLabel}>Show All</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      )}

      {showSortBlock && (
        <View style={styles.searchBlock}>
          <Text style={styles.sortLabel}>Sort by price:</Text>
          <View style={styles.sortBlock}>
            {sortOrder !== 'ascending' ? (
              <TouchableOpacity onPress={() => setSortOrder('ascending')} style={styles.sortBlock}>
                <View style={styles.circleInit} />
                <Text style={styles.sortButtonText}>  Ascending</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity onPress={() => setSortOrder('ascending')} style={styles.sortBlock}>
                <View style={styles.circleActive} />
                <Text style={styles.activeSortButtonText}>  Ascending</Text>
              </TouchableOpacity>
            )}
          </View>
          <View style={styles.sortBlock}>
            {sortOrder !== 'descending' ? (
              <TouchableOpacity onPress={() => setSortOrder('descending')} style={styles.sortBlock}>
                <View style={styles.circleInit} />
                <Text style={styles.sortButtonText}>  Descending</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity onPress={() => setSortOrder('descending')} style={styles.sortBlock}>
                <View style={styles.circleActive} />
                <Text style={styles.activeSortButtonText}>  Descending</Text>
              </TouchableOpacity>
            )}
          </View>
          <View style={styles.sortBlock}>
            {sortOrder !== 'default' ? (
              <TouchableOpacity onPress={() => setSortOrder('default')} style={styles.sortBlock}>
                <View style={styles.circleInit} />
                <Text style={styles.sortButtonText}>  Default</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity onPress={() => setSortOrder('default')} style={styles.sortBlock}>
                <View style={styles.circleActive} />
                <Text style={styles.activeSortButtonText}>  Default</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      )}

      <ScrollView>
        {filteredFlats &&
          sortedFlats(filteredFlats)
            .slice(0, visibleFlats)
            .map((flat) => (
              <View key={flat.id} style={[styles.flatBlock, flat.preferred ? styles.preferredFlat : null]}>
                <Text style={{ color: '#401F3E', fontStyle: 'italic', marginBottom: 10 }}>{flat.title}</Text>
                <Text>{flat.price} €</Text>
                <Text>{flat.size} m2</Text>
                <Text>{flat.address}</Text>

                {!flat.applied ? (
                  <TouchableOpacity style={styles.loadMoreButton} onPress={() => handleApply(flat)}>
                    <Text style={{ fontWeight: 'bold', color: '#401F3E', textAlign: 'right' }}>Apply to flat</Text>
                  </TouchableOpacity>
                ) : (
                  <Text style={{ fontWeight: '300', color: '#401F3E', textAlign: 'right' }}>Applied</Text>
                )}
              </View>
            ))}
        {visibleFlats < filteredFlats.length && (
          <TouchableOpacity style={styles.loadMoreButton} onPress={loadMore}>
            <Text style={styles.loadMoreText}>Load more..</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#5C4B51',
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
  },
  profile: {
    fontWeight: 'bold',
    alignSelf: 'flex-start',
    marginLeft: 15,
    width: 230,
    color: '#401F3E',
  },
  flatBlockWrapper: {
    display: 'flex',
    flexDirection: 'row',
  },
  flatBlock: {
    backgroundColor: '#d9e9e5',
    borderWidth: 1,
    borderColor: 'gray',
    borderRadius: 5,
    padding: 10,
    marginVertical: 10,
    marginHorizontal: 15,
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
  headerButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  headerButton: {
    color: '#401F3E',
    textAlign: 'center',
    backgroundColor: '#d9e9e5',
    borderRadius: 2,
    width: 80,
    height: 22,
    borderStyle: 'solid',
    margin: 10,
  },
  searchBlock: {
    backgroundColor: '#fbf8ea',
    padding: 10,
    margin: 10,
    borderRadius: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: 'gray',
    backgroundColor: '#d9e9e5',
    borderRadius: 5,
    padding: 5,
    marginBottom: 10,
  },
  banner: {
    width: '100%',
    height: 100,
    resizeMode: 'cover',
  },
  checkboxContainer: {
    backgroundColor: '#401F3E',
    borderRadius: 10,
    padding: 10,
    alignItems: 'center',
    margin: 0,
    width: 250,
  },
  checkboxLabel: {
    fontWeight: 'bold',
    fontSize: 20,
    marginTop: 0,
    color: '#fbf8ea',
  },
  sortLabel: {
    fontWeight: 'bold',
  },
  sortButtonText: {
    color: '#401F3E',
  },
  activeSortButtonText: {
    fontWeight: 'bold',
    color: '#401F3E',
  },
  circleInit: {
    backgroundColor: 'gray',
    borderRadius: 50,
    height: 17,
    width: 17,
  },
  circleActive: {
    borderRadius: 50,
    backgroundColor: '#401F3E',
    height: 17,
    width: 17,
  },
  sortBlock: {
    display: 'flex',
    flexDirection: 'row',
  },
}) as Styles;
//EXPERIMENTAL - custom component to have a district list in dropdown menu to select one or many

import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View, type TextStyle, type ViewStyle } from 'react-native';

import type { DistrictListProps } from '../interfaces/DistrictListProps';

interface Styles {
  button: ViewStyle;
  buttonText: TextStyle;
  option: ViewStyle;
  optionText: TextStyle;
  dropdown: ViewStyle;
}

export default function DistrictList(_: Readonly<DistrictListProps>): JSX.Element {
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);

  const handleDropdownToggle = (): void => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  return (
    <View>
      <TouchableOpacity style={styles.button} onPress={handleDropdownToggle}>
        <Text style={styles.buttonText}>{isDropdownOpen ? 'Up' : 'Down'}</Text>
      </TouchableOpacity>
      {isDropdownOpen && <ScrollView style={styles.dropdown}>{/* options placeholder */}</ScrollView>}
    </View>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 100,
    height: 40,
    backgroundColor: 'red',
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  option: {
    width: 100,
    height: 40,
    backgroundColor: 'white',
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionText: {
    color: 'black',
  },
  dropdown: {
    width: 100,
    height: 200,
  },
}) as Styles;
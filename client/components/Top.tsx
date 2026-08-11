import { StyleSheet, Text, View, type TextStyle, type ViewStyle } from 'react-native';

import type { TopProps } from '../interfaces/TopProps';

interface Styles {
  container: ViewStyle;
  text: TextStyle;
}

export default function Top(_: TopProps): JSX.Element {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>The Ultimate Berlin Wohnungssuche</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 100,
    width: 450,
    marginTop: 30,
    backgroundColor: '#401F3E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontWeight: 'bold',
    fontSize: 20,
    color: '#fbf8ea',
  },
}) as Styles;
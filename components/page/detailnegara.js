import * as React from 'react';
import { Text, View, StyleSheet, Image } from 'react-native';

export default function App({ navigation }) {
  return (
    <View style={{ backgroundColor: 'FFFFFF' }}>
      <View style={styles.container}>
        <Text
          style={{
            textAlign: 'center',
            fontWeight: 700,
            padding: 12,
            fontSize: 24,
            marginBottom: 72,
            marginTop: 12,
          }}>
          UNI SOVIET
        </Text>
      </View>
      <Image
        style={{
          marginHorizontal: 16,
          width: 300,
          height: 164,
          borderRadius: 15,
          marginTop: -52,
        }}
        source={require('../../assets/negaraunisoviet.png')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#dadada',
  },
});

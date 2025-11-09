import * as react from 'react';
import { View, Text, Image, StyleSheet, Pressable } from 'react-native';

export default function Materi({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable style={styles.arrowCon}>
          <Image
            style={styles.arrow}
            source={require('../../assets/arrow-left.png')}
          />
        </Pressable>

        <Text style={styles.judul}>S-PBB</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  // header: {
  //   header: {
  //   marginTop: 40,
  //   marginBottom: 28,
  //   marginLeft: 35,
  //   width: '100%',
  //   flexDirection: 'row',
  //   // alignItems: 'center',
  //   // justifyContent: 'center',
  // }
  // arrowCon: {
  //   backgroundColor: '#FFFFFF',
  //   width: 48,
  //   height: 48,
  //   borderRadius: '50%',
  //   justifyContent: 'center',
  //   alignItems: 'center',
  //   shadowOpacity: 0.1,
  //   shadowRadius: 20,
  //   shadowColor: '#888888',
  // },
});

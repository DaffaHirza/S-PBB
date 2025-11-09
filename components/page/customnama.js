import * as React from 'react';
import {
  StyleSheet,
  Text,
  View,
  Pressable,
  ScrollView,
  Image,
} from 'react-native';

export default function Customnama({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.img}>
        <Image
          style={styles.img1}
          source={require('../../assets/online-exam.png')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  img: {
    width: 25,
    heigh: 25,
  },
});

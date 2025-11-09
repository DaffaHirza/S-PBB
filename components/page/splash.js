import React from 'react';
import { ImageBackground, StyleSheet, Text, View, Image } from 'react-native';

export default function Splash({ navigation }) {
  return(
    <View style={styles.container}>
    <ImageBackground
      source={require('../../assets/bg.png')}
      style={styles.image}>
      <Image source={require('../../assets/logo.png')} 
      style={styles.logo} 
      />
      <Text style={styles.text}>S-PBB</Text>
    </ImageBackground>
  </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  image: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    paddingTop: 4,
    color: '#3278CC',
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  logo: {
    width: '50%', 
    height: 140, 
    color: '#3278CC',
  },
});

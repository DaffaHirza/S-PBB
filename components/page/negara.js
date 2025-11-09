import React from 'react';
import { StyleSheet, Text, View, Pressable, Image } from 'react-native';

import CustomButton from '../custom/button';

const Negara = () => (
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

    <View style={styles.negaraone}>
      <View style={styles.negara}>
        <View style={styles.conneg}>
          <Image
            style={styles.apbb}
            source={require('../../assets/unisoviet.png')}
          />
          <View style={styles.descneg}>
            <Text style={styles.join}>UNI SOVIET</Text>
            <Text style={{ color: '#A5A5A5' }}>Join PBB in 1945</Text>
          </View>
          <Pressable style={styles.detailneg}>
            <Image
              style={styles.arrowneg}
              source={require('../../assets/arrow-right.png')}
            />
          </Pressable>
        </View>
      </View>
    </View>

    <View style={styles.negara}>
      <View style={styles.conneg}>
        <Image
          style={styles.apbb}
          source={require('../../assets/unisoviet.png')}
        />
        <View style={styles.descneg}>
          <Text style={styles.join}>UNI SOVIET</Text>
          <Text style={{ color: '#A5A5A5' }}>Join PBB in 1945</Text>
        </View>
        <Pressable style={styles.detailneg}>
          <Image
            style={styles.arrowneg}
            source={require('../../assets/arrow-right.png')}
          />
        </Pressable>
      </View>
    </View>
    <View style={styles.negara}>
      <View style={styles.conneg}>
        <Image
          style={styles.apbb}
          source={require('../../assets/unisoviet.png')}
        />
        <View style={styles.descneg}>
          <Text style={styles.join}>UNI SOVIET</Text>
          <Text style={{ color: '#A5A5A5' }}>Join PBB in 1945</Text>
        </View>
        <Pressable style={styles.detailneg}>
          <Image
            style={styles.arrowneg}
            source={require('../../assets/arrow-right.png')}
          />
        </Pressable>
      </View>
    </View>
    <View style={styles.negara}>
      <View style={styles.conneg}>
        <Image
          style={styles.apbb}
          source={require('../../assets/unisoviet.png')}
        />
        <View style={styles.descneg}>
          <Text style={styles.join}>UNI SOVIET</Text>
          <Text style={{ color: '#A5A5A5' }}>Join PBB in 1945</Text>
        </View>
        <Pressable style={styles.detailneg}>
          <Image
            style={styles.arrowneg}
            source={require('../../assets/arrow-right.png')}
          />
        </Pressable>
      </View>
    </View>
    <View style={styles.negara}>
      <View style={styles.conneg}>
        <Image
          style={styles.apbb}
          source={require('../../assets/unisoviet.png')}
        />
        <View style={styles.descneg}>
          <Text style={styles.join}>UNI SOVIET</Text>
          <Text style={{ color: '#A5A5A5' }}>Join PBB in 1945</Text>
        </View>
        <Pressable style={styles.detailneg}>
          <Image
            style={styles.arrowneg}
            source={require('../../assets/arrow-right.png')}
          />
        </Pressable>
      </View>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  header: {
    marginTop: 40,
    marginBottom: 28,
    marginLeft: 35,
    width: '100%',
    flexDirection: 'row',
    // alignItems: 'center',
    // justifyContent: 'center',
  },
  arrowCon: {
    backgroundColor: '#FFFFFF',
    width: 48,
    height: 48,
    borderRadius: '50%',
    justifyContent: 'center',
    alignItems: 'center',
    shadowOpacity: 0.1,
    shadowRadius: 20,
    shadowColor: '#888888',
  },
  detailneg: {
    marginLeft: 120,
    backgroundColor: '#FFFFFF',
    width: 16,
    height: 16,
    borderRadius: '50%',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#A5A5A5',
  },
  descneg: {
    marginLeft: 12,
  },
  arrowneg: {
    width: 10,
    height: 10,
  },
  arrow: {
    width: 24,
    height: 24,
  },
  judul: {
    marginLeft: 50,
    fontSize: 36,
    justifyContent: 'center',
    fontWeight: 'bold',
  },
  conneg: {
    flexDirection: 'row',
    marginVertical: 16,
    marginLeft: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  negara: {
    width: '100%',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F3F3F3',
    flexDirection: 'row',
    marginVertical: 5,
    alignItems: 'center',
  },
  apbb: {
    width: 40,
    height: 40,
  },
  join: {
    textAlign: 20,
    color: '272323',
    fontWeight: 'bold',
  },
});

export default Negara;

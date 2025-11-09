import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  Pressable,
  ScrollView,
  Image,
} from 'react-native';

const Dashboard = () => (
  <View style={styles.container}>
    <ScrollView showsVerticalScrollIndicator={false}>
      <Text style={styles.texjud}>Halo Teman!</Text>
      <Text style={styles.texjud1}>Ayo kenali negara anggota PBB!</Text>

      <View style={styles.cont}>
        <View style={styles.rowcont}>
          <View style={styles.contr}>
            <View style={styles.textmacam}>
              <Text style={styles.textma}>
                Apa itu PBB (Perserikatan Bangsa-Bangsa)?
              </Text>
            </View>
            <View style={styles.textmacam}>
              <Text style={styles.textma2}>selengkapnya</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.cont1}>
        <View style={styles.dalam}>
          <Text style={styles.diri}>Pendiri PBB</Text>
          <Text style={styles.pendiri}>Negara para pendiri PBB</Text>
        </View>
        <View style={styles.btn}>
          <Pressable style={styles.liat}>
            <Text style={styles.lihat}>Lihat semua</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.contda}>
        <View style={styles.nega}></View>
        <View style={styles.negar}></View>
      </View>

      <View style={styles.cont2}>
        <View style={styles.dalampe}>
          <Text style={styles.apbb}>Anggota PBB</Text>
          <Text style={styles.depbb}>
            Negara anggota Perserikatan Bangsa-Bangsa ada 193 negara berdaulat
            yang menjadi anggota Perserikatan Bangsa-Bangsa (PBB) ...
          </Text>
        </View>
        <View style={styles.sel}>
          <Text style={styles.selengkapnya}>Selengkapnya</Text>
        </View>
      </View>
      <View style={styles.cont3}></View>
    </ScrollView>
  </View>
);

const styles = StyleSheet.create({
  container: {
    margin: 24,
    marginTop: 30,
    flex: 1,
  },
  texjud: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  pendiri: {
    paddingTop: 2,
    fontSize: 12,
  },
  diri: {
    fontWeight: 'bold',
    fontSize: 14,
  },
  texjud1: {
    fontSize: 14,
    paddingBottom: 10,
  },
  cont: {
    width: '100%',
    height: 140,
    backgroundColor: '#3278CC',
    borderRadius: 15,
  },
  cont1: {
    paddingTop: 19,
    flexDirection: 'row',
  },
  liat: {
    width: 100,
    height: 26,
    backgroundColor: '#3278CC',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 7,
  },
  textma: {
    // fontFamily: 'Poppins',
    fontSize: 16,
    fontWeight: 'normal',
    color: '#FAFAFA',
  },
  lihat: {
    fontSize: 10,
    color: '#FAFAFA',
    fontWeight: 'bold',
  },
  btn: {
    paddingLeft: 80,
  },
  contda: {
    paddingTop: 10,
    flexDirection: 'row',
  },
  nega: {
    width: 154,
    height: 160,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#3278CC',
  },
  negar: {
    width: 154,
    height: 160,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#3278CC',
    marginLeft: 18,
  },
  cont2: {
    width: 327,
    height: 132,
    borderColor: '#3278CC',
    borderRadius: 15,
    borderWidth: 1.5,
    marginTop: 22,
  },
  dalampe: {
    padding: 15,
  },
  apbb: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  depbb: {
    paddingTop: 8,
    fontSize: 12,
    fontWeight: 'normal',
  },
  selengkapnya: {
    paddingLeft: 220,
    fontSize: 10,
    color: '#3278CC',
  },
  cont3: {
    marginTop: 20,
    width: 327,
    height: 140,
    backgroundColor: '#3278CC',
    borderRadius: 15,
  },
});

export default Dashboard;

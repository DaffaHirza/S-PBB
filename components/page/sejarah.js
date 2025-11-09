import React from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';

const App = () => (
  <View style={styles.container}>
    <View style={styles.back}>
      <View style={styles.back}>
      </View>
      <Text style={styles.texjud}>S-PBB</Text>
    </View>
    <View style={styles.cont}>
      <ScrollView style={styles.scrollView}>
        <Text style={styles.text}>
          Perserikatan Bangsa-Bangsa (PBB) adalah organisasi antarbangsa yang
          didirikan pada tanggal 24 Oktober 1945 untuk mendorong kerjasama
          antarbangsa. Badan ini merupakan pengganti Liga Bangsa-Bangsa, dan
          didirikan setelah Perang Dunia II untuk mencegah terjadinya konflik
          serupa. Pada saat didirikan, PBB memiliki 51 negara anggota; saat ini
          terdapat 193 anggota. Selain negara anggota, beberapa organisasi
          antarbangsa, dan organisasi antarnegara mendapat tempat sebagai
          pengamat permanen yang mempunyai kantor di Markas besar PBB, dan ada
          juga yang hanya berstatus sebagai pengamat. Palestina dan Vatika
          adalah negara bukan anggota dan termasuk pengamat permanen (Vatikan
          punya wakil permanen di PBB, sedangkan Palestina punya kantor permanen
          di PBB) Markas Besar PBB terletak di New York, New York Amerika
          Serikat, dan memiliki hak ekstrateritorialitas. Kantor utama lain
          terletak di kota Jenewa, Nairobi, dan Wina. Organisasi ini didanai
          dari sumbangan yang ditaksir, dan sukarela dari negara-negara
          anggotanya.
        </Text>
        <Text style={styles.text}>
          Tujuan utama PBB adalah:
          <p>1. Menjaga perdamaian dan keamanan dunia</p>
          <p>
            2. Memajukan dan mendorong hubungan persaudaraan antarbangsa melalui
            penghormatan hak asasi manusia
          </p>
          3. Membina kerjasama antarbangsa dalam pembangunan bidang ekonomi,
          sosial, budaya, dan lingkungan 4. Menjadi pusat penyelarasan segala
          tindakan bersama terhadap negara yang membahayakan perdamaian dunia 5.
          Menyediakan bantuan kemanusiaan apabila terjadi kelaparan, bencana
          alam, dan konflik bersenjata.
        </Text>
      </ScrollView>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#009EDB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  back: {
    width: 48,
    height: 48,
    backgroundColor: 'white',
    borderRadius: 50,
    flexDirection: 'row',
  },
  cont: {
    width: 318,
    height: 547,
    borderRadius: 5,
    backgroundColor: 'white',
    alignItems: 'center',
  },
  text: {
    padding: 20,
    fontSize: 12,
    fontWeight: 'semibold',
    textAlign: 'justify',
  },
  judul: {
    fontFamily: 'Poopins',
    textAlign: 'center',
  },
});

export default App;

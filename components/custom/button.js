import * as React from 'react'
import {View, Text, Pressable, Image} from 'react-native'

const container = (props) => {
  return (
    <View style={{
    width: '100%',
    height: 72,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F3F3F3',
    flexDirection: 'row',
    marginHorizontal: '16%',
    alignItems: 'center'}}>
      <Pressable style={styles.detailneg}>
        <Image
          style={styles.arrowneg}
          source={require(props.img,)}
        />
      </Pressable>
    </View>
  )
}

export default container;
import React from 'react';
import {FlatList,Image,StyleSheet,View} from 'react-native';

export default function Photo({data}){
  return (
    <FlatList
      data={data}
      keyExtractor={(item,index)=>index.toString()}
      numColumns={2}
      renderItem={({item})=>(
        <View style={styles.imageWrapper}>
          <Image source={{uri:item}} style={styles.image}/>
        </View>
      )}
    />
  );
}

const styles=StyleSheet.create({
  imageWrapper:{
    flex:1,
    aspectRatio:1,
    margin:4,
    borderRadius:12,
    overflow:'hidden',
  },
  image:{
    width:'100%',
    height:'100%',
  },
});

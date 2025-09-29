import React from 'react';
import {View,StyleSheet} from 'react-native';
import Header from '../components/Header';
import Photo from '../components/Photo';

const images=[
  'https://up.yimg.com/ib/th/id/OIP.MInViflWTn0CIsOU3esbLwHaE5?pid=Api&rs=1&c=1&qlt=95&w=142&h=94',
  'https://up.yimg.com/ib/th/id/OIP.MCLzVoExgXPyNi_V5gb1AwHaE7?pid=Api&rs=1&c=1&qlt=95&w=141&h=94',
  'https://up.yimg.com/ib/th/id/OIP.uHaqRdiMzWSMCR2LzsmhtQHaEZ?pid=Api&rs=1&c=1&qlt=95&w=158&h=94',
  'https://tse2.mm.bing.net/th/id/OIP.xqe_f1_7Zrsr-nMCrH9bhAHaEo?pid=Api&P=0&h=180',
  'https://tse1.mm.bing.net/th/id/OIP.9FIiKATaQ0tNuMP3kjjKOwHaE8?pid=Api&P=0&h=180',
];

export default function SavedScreen(){
  return (
    <View style={styles.container}>
      <Header/>
      <Photo data={images}/>
    </View>
  );
}

const styles=StyleSheet.create({
  container:{
    flex:1,backgroundColor:'#f8f8f8',},
});

import React from 'react';
import {View,Text,Image,StyleSheet} from 'react-native';
import {Ionicons} from '@expo/vector-icons';

export default function Header(){
  return(
    <View style={styles.container}>
      
        <Ionicons name="arrow-back" size={24} color="#000" />
      
      <View style={styles.titleContainer}>
        <Text style={[styles.text,styles.inactive]}>Followers</Text>
        <Text style={styles.title}>Saved</Text>
        <Text style={[styles.text,styles.inactive]}>Following</Text>
      </View>
      <Image source={{uri:'https://tse4.mm.bing.net/th/id/OIP.nyFLBYjD207JNHC4hBQBAwHaE8?pid=Api&P=0&h=180'}} style={styles.avatar}/></View>
  );
}

const styles=StyleSheet.create({
  container:{ flexDirection:'row', alignItems:'center', justifyContent:'space-between', paddingHorizontal:16,paddingTop:40,},
  titleContainer:{flexDirection:'row', alignItems:'center',gap: 8,},
  text:{fontSize:14},
  inactive:{color:'#aaa'},
  title:{fontSize:18,fontWeight:'bold',marginHorizontal:8},
  avatar:{width:32,height:32,borderRadius:16},
});

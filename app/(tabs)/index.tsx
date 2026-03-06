import { ProductList } from '@/src/ProductList';
import { useEffect, useState } from 'react';
import { ImageBackground, StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const [img, setimg] = useState('https://thumbs.dreamstime.com/b/black-lotus-flower-logo-lotus-flower-icon-black-lotus-flower-logo-lotus-flower-icon-white-131559799.jpg');
  let image = { uri: img };
  useEffect (()=>{
    initialimg();
  }, []);
  
  const initialimg = () =>{
    return setTimeout(()=>{
      setimg(" ");
    }, 1000) 
  }


  return (
    <SafeAreaProvider>
      <SafeAreaView style={{backgroundColor:'white', flex:1}}>
        {
          img === " " ? <ProductList/> : <ImageBackground source={image} resizeMode="cover" style={styles.image}></ImageBackground> 
        }
      </SafeAreaView>
    </SafeAreaProvider>
  )
}

const styles = StyleSheet.create({
  image: {
    flex: 1,
    justifyContent: 'center',
    alignItems:'center'
  }
});
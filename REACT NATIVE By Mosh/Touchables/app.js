// when you touch on photo then the opacity of the photo decrease



import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, Image, TouchableOpacity, View, SafeAreaView } from 'react-native';

const handlePress = () => console.log('APO NJOOO');

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <Text numberOfLines={1} onPress={handlePress}>Hello react native</Text>

    <TouchableOpacity onPress={()=>console.log('image clicked')}> 
     <Image 
  source={require('./assets/photo.jpeg')} 
  style={{ width: 200, height: 300 }}
/>
</TouchableOpacity>
     
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'blue',
    justifyContent: 'center',
    alignItems: 'center'
    
  },
});
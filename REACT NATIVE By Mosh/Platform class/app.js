import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, Image, Alert, Platform, View, SafeAreaView, Button } from 'react-native';


export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <Button   title='click me '
       onPress={()=>Alert.prompt('my title','my massage',(text)=>console.log(text))} />
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'pinkS',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0
    
  },
});
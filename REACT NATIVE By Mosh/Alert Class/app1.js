


import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, Image, TouchableHighlight, Alert, View, SafeAreaView, Button } from 'react-native';

const handlePress = () => console.log('APO NJOOO');

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <Button   title='click me '{/* here you gonna know which button you have pressed so after pressing look terminal (no or yes)*/}
       onPress={()=>Alert.alert('My title','My message',[{text:'yes', onPress:()=>console.log('Yes')},{text:'no',onPress:()=>console.log('no')}])} />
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
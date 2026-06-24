import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, Image, TouchableHighlight, View, SafeAreaView, Button } from 'react-native';

const handlePress = () => console.log('APO NJOOO');

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <Button   title='click me ' onPress={()=>console.log('button clicked')} />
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
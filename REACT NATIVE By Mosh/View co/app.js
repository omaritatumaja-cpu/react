import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, SafeAreaView } from 'react-native';

export default function App() {
  let x = 1;
  console.log('App executed')
  console.log('App executhvjdrshgded')
  console.log('App executed')
  console.log('App executhvjdrshgded')
  return (
    <SafeAreaView style={styles.container}>
      <Text>Hello react native</Text>
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'skyblue',
    
  },
});
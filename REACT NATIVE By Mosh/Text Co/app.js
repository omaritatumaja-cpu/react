import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, SafeAreaView } from 'react-native';
const hanndlePress = console.log('APO NJOOO')
export default function App() {
  
  return (
    <View style={styles.container}>
      <Text numberOfLines={1} onPress={hanndlePress}>Hello react native</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'skyblue',
    
  },
});
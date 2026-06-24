import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, Dimensions, Image, Alert, Platform, View, SafeAreaView, Button } from 'react-native';
import { useDimensions, useDeviceOrientation } from '@react-native-community/hooks';

export default function App() {
  console.log(useDeviceOrientation())
  return (
    <SafeAreaView style={styles.container}>
      <View  style={{backgroundColor:'blue',
                    flex:1
       }
     }> 

      <View  style={{backgroundColor:'black',
                    flex:3
       }
     }>  
     
     <View  style={{backgroundColor:'yellow',
                    flex:1
       }
     }/> 
     
     <View  style={{backgroundColor:'blue',
                    flex:1
       }
     }/>



     </View>

      <View  style={{backgroundColor:'yellow',
                    flex:1
       }
     }/> 

      <View  style={{backgroundColor:'red',
                    flex:1
       }
     }/> 
      </View>


<Text> leo</Text>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    
    paddingTop: 20
    
  },
});
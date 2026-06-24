import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, Dimensions, Image, Alert, Platform, View, SafeAreaView, Button } from 'react-native';
import { useDimensions, useDeviceOrientation } from '@react-native-community/hooks';

export default function App() {
  console.log(useDeviceOrientation())
  return (
    <SafeAreaView style={styles.container}>
      <View  style={{backgroundColor:'blue',
                    width:100,
                    height:100,
                    flexDirection:'row'
       }
     }> 

      <View  style={{backgroundColor:'green',
                    width:100,
                    height:100
       }
     }>  
     
     <View  style={{backgroundColor:'yellow',
                    width:100,
                    height:100
       }
     }/> 
     
     



     </View>

      <View  style={{backgroundColor:'black',
                    width:100,
                    height:100
       }
     }/> 

      <View  style={{backgroundColor:'red',
                    width:100,
                    height:100
       }
     }/> 
      </View>



    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    
    paddingTop: 20
    
  },
});
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, Dimensions, Image, Alert, Platform, View, SafeAreaView, Button } from 'react-native';
import { useDimensions, useDeviceOrientation } from '@react-native-community/hooks';

export default function App() {
  console.log(useDeviceOrientation())
  return (
    <SafeAreaView style={styles.container}>


      
      <View  style={{
                    width:100,
                    height:100,
                    flex:1,
                    flexDirection:'row',
                    justifyContent:'space-evenly',
                    alignItems:'center',
                    
       }
     }> 

      <View  style={{backgroundColor:'green',
                    width:100,
                    height:100,
                    top:100
       }
     }/>  
     
     
      <View  style={{backgroundColor:'black',
                    width:100,
                    height:10,
                    bottom:-200
       }
     }/> 

      <View  style={{backgroundColor:'skyblue',
                    width:100,
                    height:100
       }
     }/> 


<View  style={{backgroundColor:'yellow',
                    width:100,
                    height:100,
                    right:40
       }
     }/> 


<View  style={{backgroundColor:'blue',
                    width:100,
                    height:100,
                    top:-17
       }
     }/>









      </View>



    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    
    
    
  },
});
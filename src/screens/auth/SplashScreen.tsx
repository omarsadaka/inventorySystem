import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect } from 'react';
import { View, StyleSheet, Image } from 'react-native';

const SplashScreen = ({ navigation }: any) => {
  useEffect(() => {
    start();
  }, []);

  const start = async () => {
    const email = await AsyncStorage.getItem('@UserEmail');
    if (email) {
      setTimeout(() => {
        navigation.replace('Home');
      }, 3000);
    } else {
      setTimeout(() => {
        navigation.replace('Login');
      }, 3000);
    }
  };
  return (
    <View style={styles.container}>
      <Image
        source={require('../../assets/images/react.png')}
        style={styles.image}
      />
    </View>
  );
};

export default SplashScreen;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#00CEBC',
    justifyContent: 'center',
  },
  image: {
    width: 70,
    height: 70,
    alignSelf: 'center',
  },
});

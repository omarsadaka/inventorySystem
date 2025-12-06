import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Text, Dimensions } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const HomeHeader = ({ logOut }: { logOut: () => void }) => {
  const { height } = Dimensions.get('window');
  const [userEmail, setUserEmail] = useState<string>('');

  useEffect(() => {
    getUserEmail();
  }, []);
  const getUserEmail = async () => {
    const email = await AsyncStorage.getItem('@UserEmail');
    if (email) {
      setUserEmail(email);
    }
  };

  return (
    <View style={[styles.container, { height: height * 0.2 }]}>
      <View style={styles.row}>
        <Text style={styles.userEmail}>{`Welcome: ${userEmail}`}</Text>
        <Icon
          name="logout"
          size={30}
          color="red"
          onPress={() => {
            logOut();
          }}
        />
      </View>
      <Text style={styles.title}>{'Dashboard'}</Text>
    </View>
  );
};

export default HomeHeader;
const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingTop: '5%',
    backgroundColor: '#007bff',
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  userEmail: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'left',
    flex: 1,
  },
  title: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 5,
  },
  row: {
    width: '100%',
    flexDirection: 'row',
    paddingHorizontal: 6,
  },
});

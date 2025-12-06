import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Image,
} from 'react-native';
import { executeSql } from '../../db/database';
import { showMessage } from 'react-native-flash-message';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DB } from '../../db/queries';

export default function LoginScreen({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const checkEmail = (mail?: string) => {
    var validation =
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    if (mail && validation.test(mail)) return true;
    return false;
  };

  const onLogin = async () => {
    if (!email || !password) {
      // Alert.alert('Error', 'Please enter email and password');
      showMessage({
        message: 'Error: Please enter email and password',
        type: 'danger',
        position: 'bottom',
      });
      return;
    }
    if (!checkEmail(email)) {
      showMessage({
        message: 'Error:  Entet valid email',
        type: 'danger',
        position: 'bottom',
      });
      return;
    }

    try {
      const res = await executeSql(
        'SELECT * FROM users WHERE email = ? AND password = ?',
        [email, password],
      );
      console.log('user', res);
      const user = res[0].rows.raw()[0];

      if (!user) {
        await DB.insert('users', ['email', 'password'], [email, password]);
        showMessage({
          message: 'Added:  User added successfully',
          type: 'success',
          position: 'bottom',
        });
      }
      await AsyncStorage.setItem('@UserEmail', email);
      navigation.replace('Home');
    } catch (e) {
      showMessage({
        message: 'Error:  Invalid credentials',
        type: 'danger',
        position: 'bottom',
      });
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputsContainer}>
        <Image
          source={require('../../assets/images/react.png')}
          style={styles.image}
        />
        <Text style={styles.title}>System Login</Text>
        <TextInput
          placeholder="Email"
          placeholderTextColor={'#D8D8D8'}
          style={styles.input}
          onChangeText={setEmail}
          autoCapitalize="none"
        />

        <TextInput
          placeholder="Password"
          placeholderTextColor={'#D8D8D8'}
          style={styles.input}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity style={styles.button} onPress={onLogin}>
          <Text style={styles.buttonText}>LOGIN</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 15,
    backgroundColor: '#f8f9fa',
  },
  inputsContainer: {
    height: '80%',
    paddingHorizontal: 10,
    backgroundColor: '#fff',
    justifyContent: 'center',
    elevation: 2,
    borderRadius: 10,
    shadowOpacity: 0.2,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 40,
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 8,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ddd',
    color: '#272424',
  },
  button: {
    backgroundColor: '#00CEBC',
    padding: 15,
    borderRadius: 8,
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  image: {
    width: 70,
    height: 70,
    alignSelf: 'center',
  },
});

import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { DB } from '../../db/queries';
import { Customer } from '../../types/models';
import Header from '../../component/Header';
import { showMessage } from 'react-native-flash-message';

export default function AddCustomerScreen() {
  const navigation = useNavigation();
  const route =
    useRoute<RouteProp<{ params: { customer?: Customer } }, 'params'>>();

  const editing = route.params?.customer;

  const [name, setName] = useState(editing?.name || '');
  const [phone, setPhone] = useState(editing?.phone || '');
  const [email, setEmail] = useState(editing?.email || '');

  const saveCustomer = async () => {
    if (!name.trim() || !phone.trim()) {
      showMessage({
        message: 'Error:  Name and phone are required',
        type: 'danger',
        position: 'bottom',
      });
      return;
    }
    if (!phone.trim().startsWith('01')) {
      showMessage({
        message: 'Error:  Enter valid phone number',
        type: 'danger',
        position: 'bottom',
      });
      return;
    }

    if (editing) {
      await DB.update(
        'customers',
        ['name', 'phone', 'email'],
        [name, phone, email],
        editing.id,
      );
      showMessage({
        message: 'Updated:  Customer updated successfully',
        type: 'success',
        position: 'bottom',
      });
    } else {
      await DB.insert(
        'customers',
        ['name', 'phone', 'email'],
        [name, phone, email],
      );
      showMessage({
        message: 'Saved:  Customer added successfully',
        type: 'success',
        position: 'bottom',
      });
    }

    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Header title={'Add Customer'} navigation={navigation} showBack />
      <View style={styles.cardContainer}>
        <Text style={styles.label}>Customer Name</Text>
        <TextInput
          value={name}
          placeholderTextColor={'#D8D8D8'}
          onChangeText={setName}
          style={styles.input}
          placeholder="Enter name"
        />

        <Text style={styles.label}>Phone</Text>
        <TextInput
          value={phone}
          onChangeText={setPhone}
          placeholderTextColor={'#D8D8D8'}
          style={styles.input}
          keyboardType="phone-pad"
          placeholder="01*********"
          maxLength={11}
        />

        <Text style={styles.label}>Email (optional)</Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholderTextColor={'#D8D8D8'}
          style={styles.input}
          placeholder="example@mail.com"
        />

        <TouchableOpacity style={styles.saveBtn} onPress={saveCustomer}>
          <Text style={styles.saveText}>{editing ? 'Update' : 'Save'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  cardContainer: {
    flex: 1,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
    justifyContent: 'center',
    elevation: 2,
    margin: 10,
    borderRadius: 10,
    shadowOpacity: 0.2,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },
  label: { fontSize: 16, marginTop: 12, fontWeight: '600' },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 8,
    marginTop: 6,
    color: '#272424',
  },
  saveBtn: {
    marginTop: 20,
    backgroundColor: '#00a86b',
    padding: 14,
    borderRadius: 8,
  },
  saveText: {
    textAlign: 'center',
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

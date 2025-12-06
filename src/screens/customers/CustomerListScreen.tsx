import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { DB } from '../../db/queries';
import { Customer } from '../../types/models';
import Header from '../../component/Header';
import AlertModal from '../../component/AlertModal';

export default function CustomerListScreen() {
  const navigation = useNavigation();
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [showModal, setShowModal] = useState<boolean>(false);

  const loadCustomers = async () => {
    const data = await DB.getAll('customers');
    setCustomers(data);
  };

  const deleteCustomer = async (id: number) => {
    await DB.delete('customers', id);
    setShowModal(false);
    loadCustomers();
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', loadCustomers);
    return unsubscribe;
  }, []);

  const renderItem = ({ item }: { item: Customer }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        navigation.navigate('AddCustomer' as never, { customer: item } as never)
      }
    >
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.sub}>{item.phone}</Text>
        {item.email ? <Text style={styles.sub}>{item.email}</Text> : null}
      </View>
      <View style={{ justifyContent: 'center' }}>
        <TouchableOpacity
          onPress={() => {
            navigation.navigate(
              'AddCustomer' as never,
              { customer: item } as never,
            );
          }}
        >
          <Text style={styles.edit}>Edit</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setShowModal(true)}>
          <Text style={styles.delete}>Delete</Text>
        </TouchableOpacity>
      </View>
      <AlertModal
        label="Confirm"
        body="Are you sure you want to delete this customer?"
        showModal={showModal}
        onClose={() => setShowModal(false)}
        action={() => deleteCustomer(item.id)}
      />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Header title={'Add Customer'} navigation={navigation} showBack={false} />
      <View style={styles.customersContainer}>
        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => navigation.navigate('AddCustomer' as never)}
        >
          <Text style={styles.addText}>+ Add Customer</Text>
        </TouchableOpacity>

        <FlatList
          data={customers}
          keyExtractor={i => i.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  customersContainer: {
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
  card: {
    flexDirection: 'row',
    padding: 10,
    borderRadius: 8,
    backgroundColor: '#f6f6f6',
    marginBottom: 10,
  },
  name: { fontSize: 18, fontWeight: '600' },
  sub: { fontSize: 14, opacity: 0.7 },
  addBtn: {
    backgroundColor: '#00CEBC',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    marginTop: 6,
  },
  addText: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
    fontWeight: '600',
  },
  edit: { color: 'blue', fontWeight: 'bold' },
  delete: { color: 'red', fontWeight: 'bold', marginTop: 6 },
});

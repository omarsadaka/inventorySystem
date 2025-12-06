import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { executeSql } from '../../db/database';
import HomeHeader from '../../component/HomeHeader';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AlertModal from '../../component/AlertModal';

export default function HomeScreen({ navigation }: any) {
  const [summary, setSummary] = useState({
    items: 0,
    customers: 0,
    invoices: 0,
  });
  const [showModal, setShowModal] = useState<boolean>(false);

  const loadSummary = async () => {
    const itemsRes = await executeSql('SELECT COUNT(*) AS total FROM items');
    const customersRes = await executeSql(
      'SELECT COUNT(*) AS total FROM customers',
    );
    const invoiceRes = await executeSql(
      'SELECT COUNT(*) AS total FROM invoices',
    );

    setSummary({
      items: itemsRes[0].rows.raw()[0].total,
      customers: customersRes[0].rows.raw()[0].total,
      invoices: invoiceRes[0].rows.raw()[0].total,
    });
  };

  useEffect(() => {
    const focus = navigation.addListener('focus', loadSummary);
    return focus;
  }, []);

  const logOut = () => {
    setShowModal(false);
    AsyncStorage.removeItem('@UserEmail');
    navigation.navigate('Login');
  };

  return (
    <View style={styles.container}>
      {/* <Text style={styles.title}>Dashboard</Text> */}
      <HomeHeader logOut={() => setShowModal(true)} />

      <View style={styles.cardRow}>
        <View style={styles.card}>
          <Text style={styles.cardNumber}>{summary.items}</Text>
          <Text>Items</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardNumber}>{summary.customers}</Text>
          <Text>Customers</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardNumber}>{summary.invoices}</Text>
          <Text>Invoices</Text>
        </View>
      </View>
      {/* <View style={styles.items}>
        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => navigation.navigate('ItemMenu')}
        >
          <Text style={styles.menuText}>Item Menu</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => navigation.navigate('InvoiceList')}
        >
          <Text style={styles.menuText}>Transaction Menu</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => navigation.navigate('Customers')}
        >
          <Text style={styles.menuText}>Customers</Text>
        </TouchableOpacity>
      </View> */}
      <AlertModal
        label="LogOut"
        body="Are you sure you want to logOut?"
        showModal={showModal}
        onClose={() => setShowModal(false)}
        action={() => logOut()}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  items: {
    flex: 1,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
    justifyContent: 'center',
    elevation: 2,
    marginTop: 10,
    borderRadius: 10,
    shadowOpacity: 0.2,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 20 },
  cardRow: {
    width: '100%',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    width: '60%',
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 3,
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    marginVertical: 5,
  },
  cardNumber: { fontSize: 22, fontWeight: 'bold' },
  menuButton: {
    backgroundColor: '#007bff',
    padding: 15,
    marginTop: 20,
    borderRadius: 8,
  },
  menuText: { color: '#fff', textAlign: 'center', fontWeight: 'bold' },
});

import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { DB } from '../../db/queries';
import { Invoice } from '../../types/models';
import { formatCurrency } from '../../utils/format';
import Header from '../../component/Header';
import AlertModal from '../../component/AlertModal';

export default function InvoiceListScreen() {
  const navigation = useNavigation();
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [showModal, setShowModal] = useState<boolean>(false);

  const loadInvoices = async () => {
    const data = await DB.getAll('invoices');
    setInvoices(data);
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', loadInvoices);
    return unsubscribe;
  }, []);

  const deleteInvoice = async (id: number) => {
    await DB.delete('invoices', id);
    setShowModal(false);
    loadInvoices();
  };

  const renderItem = ({ item }: { item: Invoice }) => (
    <View style={styles.card}>
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{item.invoice_number}</Text>
        <Text style={styles.sub}>Date: {item.date}</Text>
        <Text style={styles.sub}>Total: {formatCurrency(item.total)}</Text>
        <Text style={styles.sub}>VAT: {formatCurrency(item.vat)}</Text>
        <Text style={styles.sub}>Due: {formatCurrency(item.due)}</Text>
      </View>

      <View style={{ justifyContent: 'center' }}>
        <TouchableOpacity onPress={() => setShowModal(true)}>
          <Text style={styles.delete}>Delete</Text>
        </TouchableOpacity>
      </View>
      <AlertModal
        label="Confirm"
        body="Are you sure you want to delete this Invoice?"
        showModal={showModal}
        onClose={() => setShowModal(false)}
        action={() => deleteInvoice(item.id)}
      />
    </View>
  );

  return (
    <View style={styles.container}>
      <Header
        title={'Create Invoice'}
        navigation={navigation}
        showBack={false}
      />
      <View style={styles.invoiceContainer}>
        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => navigation.navigate('CreateInvoice' as never)}
        >
          <Text style={styles.addText}>+ Create Invoice</Text>
        </TouchableOpacity>

        <FlatList
          data={invoices}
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
  addBtn: {
    backgroundColor: '#00CEBC',
    padding: 12,
    borderRadius: 10,
    marginBottom: 16,
    marginTop: 6,
  },
  invoiceContainer: {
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
  addText: { color: '#fff', fontWeight: '600', textAlign: 'center' },
  card: {
    flexDirection: 'row',
    padding: 14,
    borderRadius: 10,
    backgroundColor: '#f2f2f2',
    marginBottom: 12,
  },
  title: { fontSize: 18, fontWeight: '700' },
  sub: { fontSize: 14, marginTop: 2 },
  edit: { color: 'blue', fontWeight: 'bold' },
  delete: { color: 'red', fontWeight: 'bold', marginTop: 6 },
});

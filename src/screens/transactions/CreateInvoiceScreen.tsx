import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  ScrollView,
  Platform,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Picker } from '@react-native-picker/picker';
import { useNavigation } from '@react-navigation/native';
import { DB } from '../../db/queries';
import { Customer, Category, Item } from '../../types/models';
import { formatCurrency, generateInvoiceNumber } from '../../utils/format';
import Header from '../../component/Header';

export default function CreateInvoiceScreen() {
  const navigation = useNavigation();

  const [date, setDate] = useState(new Date());
  const [customerId, setCustomerId] = useState<number | null>(null);

  const [categories, setCategories] = useState<Category[]>([]);
  const [items, setItems] = useState<Item[]>([]);
  const [filteredItems, setFilteredItems] = useState<Item[]>([]);

  const [invoiceItems, setInvoiceItems] = useState<any[]>([]);
  const [selectedCat, setSelectedCat] = useState<number | null>(null);
  const [selectedItem, setSelectedItem] = useState<number | null>(null);
  const [qty, setQty] = useState('');
  const [price, setPrice] = useState('');

  const [customers, setCustomers] = useState<Customer[]>([]);
  const [showDate, setShowDate] = useState<boolean>(false);

  //--------------------------------------------------
  // Load Data
  //--------------------------------------------------
  const loadData = async () => {
    setCustomers(await DB.getAll('customers'));
    setCategories(await DB.getAll('categories'));
    const allItems = await DB.getAll('items');
    setItems(allItems);
  };

  useEffect(() => {
    loadData();
  }, []);

  //--------------------------------------------------
  // Filter items by selected category
  //--------------------------------------------------
  useEffect(() => {
    if (selectedCat) {
      setFilteredItems(items.filter(i => i.category_id === selectedCat));
    }
  }, [selectedCat]);

  //--------------------------------------------------
  // Add item to invoice
  //--------------------------------------------------
  const addItem = () => {
    if (!selectedItem || !qty || !price) return;

    const item = items.find(i => i.id === selectedItem);
    const amount = Number(qty) * Number(price);

    setInvoiceItems(prev => [
      ...prev,
      {
        item_id: item!.id,
        name: item!.name,
        qty: Number(qty),
        price: Number(price),
        amount,
      },
    ]);

    setQty('');
    setPrice('');
    setSelectedItem(null);
  };

  // Calculate Date
  const onChange = (event, selectedDate) => {
    setShowDate(false);
    if (selectedDate) {
      setDate(selectedDate);
    }
  };

  //--------------------------------------------------
  // Calculate invoice totals
  //--------------------------------------------------
  const total = invoiceItems.reduce((sum, x) => sum + x.amount, 0);
  const vat = Number((total * 0.14).toFixed(2));
  const due = total + vat;

  //--------------------------------------------------
  // Save invoice
  //--------------------------------------------------
  const saveInvoice = async () => {
    if (!customerId || invoiceItems.length === 0) return;

    // Step 1: Insert main invoice
    const insertResult = await DB.insert(
      'invoices',
      ['invoice_number', 'customer_id', 'date', 'total', 'vat', 'due'],
      ['TEMP', customerId, date.toISOString().split('T'), total, vat, due],
    );

    const invoiceId = insertResult[0].insertId;
    const invoiceNo = generateInvoiceNumber(invoiceId);

    // Update invoice number
    await DB.update('invoices', ['invoice_number'], [invoiceNo], invoiceId);

    // Step 2: Insert invoice items
    for (let row of invoiceItems) {
      await DB.insert(
        'invoice_items',
        ['invoice_id', 'item_id', 'qty', 'price', 'amount'],
        [invoiceId, row.item_id, row.qty, row.price, row.amount],
      );

      // Step 3: Reduce stock
      const item = items.find(i => i.id === row.item_id);
      const newQty = item!.quantity - row.qty;

      await DB.update('items', ['quantity'], [newQty], row.item_id);
    }

    navigation.goBack();
  };

  //--------------------------------------------------
  // Render Invoice Item Row
  //--------------------------------------------------
  const renderRow = ({ item }: any) => (
    <View style={styles.row}>
      <Text style={styles.rowText}>{item.name}</Text>
      <Text style={styles.rowText}>Qty: {item.qty}</Text>
      <Text style={styles.rowText}>Price: {item.price}</Text>
      <Text style={styles.rowText}>Amt: {formatCurrency(item.amount)}</Text>
    </View>
  );

  //--------------------------------------------------
  // Screen UI
  //--------------------------------------------------
  return (
    <View style={styles.container}>
      <Header title={'Create Inventory'} navigation={navigation} showBack />
      <View style={styles.cardContainer}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Customer Picker */}
          <Text style={styles.label}>Customer</Text>
          <Picker
            selectedValue={customerId}
            onValueChange={v => setCustomerId(v)}
            style={styles.picker}
          >
            <Picker.Item label="Select Customer" value={null} />
            {customers.map(c => (
              <Picker.Item key={c.id} label={c.name} value={c.id} />
            ))}
          </Picker>

          {/* Date Picker */}
          <Text style={styles.label}>Invoice Date</Text>
          <TouchableOpacity
            style={styles.dateContainer}
            onPress={() => setShowDate(true)}
          >
            <Text style={styles.dateText}>
              {date
                ? date.toISOString().split('T')[0] +
                  ' ' +
                  date.toISOString().split('T')[1].split('.')[0]
                : 'Select date'}
            </Text>
          </TouchableOpacity>
          {showDate && (
            <DateTimePicker
              value={date}
              mode="date"
              display={Platform.OS === 'ios' ? 'spinner' : 'default'}
              onChange={onChange}
            />
          )}

          {/* Category Picker */}
          <Text style={styles.label}>Category</Text>
          <Picker
            selectedValue={selectedCat}
            onValueChange={v => setSelectedCat(v)}
            style={styles.picker}
          >
            <Picker.Item label="Select Category" value={null} />
            {categories.map(c => (
              <Picker.Item key={c.id} label={c.name} value={c.id} />
            ))}
          </Picker>

          {/* Item Picker */}
          <Text style={styles.label}>Item</Text>
          <Picker
            selectedValue={selectedItem}
            onValueChange={v => setSelectedItem(v)}
            style={styles.picker}
          >
            <Picker.Item label="Select Item" value={null} />
            {filteredItems.map(i => (
              <Picker.Item key={i.id} label={i.name} value={i.id} />
            ))}
          </Picker>

          {/* Qty & Price */}
          <View style={styles.rowInput}>
            <TextInput
              placeholder="Qty"
              placeholderTextColor={'#D8D8D8'}
              value={qty}
              onChangeText={setQty}
              keyboardType="numeric"
              style={styles.input}
            />
            <TextInput
              placeholder="Price"
              placeholderTextColor={'#D8D8D8'}
              value={price}
              onChangeText={setPrice}
              keyboardType="numeric"
              style={styles.input}
            />
          </View>

          {/* Add item */}
          <TouchableOpacity style={styles.addItem} onPress={addItem}>
            <Text style={styles.btnText}>Add Item</Text>
          </TouchableOpacity>

          {/* Item List */}
          <FlatList
            scrollEnabled={false}
            data={invoiceItems}
            renderItem={renderRow}
            keyExtractor={(_, i) => i.toString()}
            style={{ marginTop: 10, maxHeight: 200 }}
          />

          {/* Totals */}
          <View style={styles.totalBox}>
            <Text style={styles.totalLine}>Total: {formatCurrency(total)}</Text>
            <Text style={styles.totalLine}>
              VAT (14%): {formatCurrency(vat)}
            </Text>
            <Text style={styles.totalFinal}>
              Grand Total: {formatCurrency(due)}
            </Text>
          </View>

          {/* Save */}
          <TouchableOpacity style={styles.saveBtn} onPress={saveInvoice}>
            <Text style={styles.btnText}>Save Invoice</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </View>
  );
}

//--------------------------------------------------
// Styles
//--------------------------------------------------
const styles = StyleSheet.create({
  container: { backgroundColor: '#fff', flex: 1 },
  cardContainer: {
    flex: 1,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
    justifyContent: 'center',
    elevation: 2,
    margin: 10,
    borderRadius: 10,
    shadowOpacity: 0.2,
    paddingVertical: 6,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },
  label: { marginTop: 10, marginBottom: 4, fontWeight: '600' },
  picker: {
    backgroundColor: '#f2f2f2',
    borderRadius: 8,
    marginBottom: 10,
    // height: 60,
  },

  rowInput: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 10,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    padding: 10,
    borderColor: '#ccc',
    borderRadius: 8,
    color: '#272424',
  },
  addItem: {
    backgroundColor: '#1f75fe',
    padding: 12,
    borderRadius: 8,
    marginTop: 10,
  },
  btnText: { color: '#fff', textAlign: 'center', fontWeight: '600' },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#f7f7f7',
    padding: 10,
    borderRadius: 6,
    marginBottom: 6,
  },
  rowText: { fontSize: 13, flex: 1 },

  totalBox: {
    marginTop: 20,
    backgroundColor: '#fafafa',
    padding: 12,
    borderRadius: 8,
  },
  totalLine: { fontSize: 16, fontWeight: '600' },
  totalFinal: { fontSize: 18, fontWeight: '800', marginTop: 10 },

  saveBtn: {
    backgroundColor: '#00a86b',
    padding: 12,
    borderRadius: 10,
    marginTop: 20,
  },
  dateContainer: {
    backgroundColor: '#f2f2f2',
    borderRadius: 8,
    marginBottom: 10,
    paddingVertical: 10,
  },
  dateText: {
    color: '#000',
    textAlign: 'center',
    fontWeight: '600',
  },
});

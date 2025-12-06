import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { DB } from '../../db/queries';
import Header from '../../component/Header';
import { showMessage } from 'react-native-flash-message';
import { useIsFocused } from '@react-navigation/native';

export default function AddItemScreen({ navigation }: any) {
  const [name, setName] = useState('');
  const [categoryId, setCategoryId] = useState<number | null>(null);
  const [price, setPrice] = useState('');
  const [qty, setQty] = useState('');
  const [categories, setCategories] = useState<any[]>([]);
  const isFocused = useIsFocused();

  const loadCategories = async () => {
    const res = await DB.getAll('categories');
    setCategories(res);
  };

  useEffect(() => {
    if (!isFocused) return;
    loadCategories();
  }, [isFocused]);

  const onSave = async () => {
    if (!name || !price || !qty || !categoryId) {
      showMessage({
        message: 'Error:  Please fill all fields',
        type: 'danger',
        position: 'bottom',
      });
      return;
    }

    await DB.insert(
      'items',
      ['name', 'category_id', 'price', 'quantity'],
      [name, categoryId, Number(price), Number(qty)],
    );

    showMessage({
      message: 'Success:  Item added',
      type: 'success',
      position: 'bottom',
    });
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Header title={'Add Item'} navigation={navigation} showBack />
      <View style={styles.cardContainer}>
        <TextInput
          style={styles.input}
          placeholderTextColor={'#D8D8D8'}
          placeholder="Item name"
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.label}>Category</Text>
        {categories.map(c => (
          <TouchableOpacity
            key={c.id}
            style={[
              styles.catBtn,
              categoryId === c.id && { backgroundColor: '#0d6efd' },
            ]}
            onPress={() => setCategoryId(c.id)}
          >
            <Text style={styles.catText}>{c.name}</Text>
          </TouchableOpacity>
        ))}
        {categories?.length == 0 && (
          <TouchableOpacity
            style={[styles.btn, { marginTop: 0, marginBottom: 15 }]}
            onPress={() => navigation.navigate('Categories')}
          >
            <Text style={styles.btnText}>Add category first</Text>
          </TouchableOpacity>
        )}

        <TextInput
          style={styles.input}
          placeholderTextColor={'#D8D8D8'}
          placeholder="Price"
          keyboardType="numeric"
          value={price}
          onChangeText={setPrice}
        />

        <TextInput
          style={styles.input}
          placeholderTextColor={'#D8D8D8'}
          placeholder="Quantity"
          keyboardType="numeric"
          value={qty}
          onChangeText={setQty}
        />

        {categories?.length > 0 && (
          <TouchableOpacity style={styles.btn} onPress={onSave}>
            <Text style={styles.btnText}>Save Item</Text>
          </TouchableOpacity>
        )}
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
  title: { fontSize: 26, fontWeight: 'bold', marginBottom: 20 },
  label: { marginVertical: 10, fontWeight: 'bold' },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
    color: '#272424',
  },
  catBtn: {
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#e9ecef',
    marginBottom: 8,
  },
  catText: { fontWeight: 'bold' },
  btn: {
    backgroundColor: '#0d6efd',
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
  },
  btnText: { color: '#fff', fontWeight: 'bold', textAlign: 'center' },
});

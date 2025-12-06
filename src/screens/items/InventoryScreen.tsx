import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { executeSql } from '../../db/database';
import Header from '../../component/Header';

export default function InventoryScreen({ navigation }: any) {
  const [data, setData] = useState<any[]>([]);

  const load = async () => {
    const res = await executeSql(`
      SELECT items.id, items.name, quantity, categories.name AS category
      FROM items 
      LEFT JOIN categories ON categories.id = items.category_id
    `);

    setData(res[0].rows.raw());
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <View style={styles.container}>
      <Header title={'Inventory'} navigation={navigation} showBack />

      <FlatList
        data={data}
        keyExtractor={i => i.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.name}>{item.name}</Text>
            <Text>Category: {item.category}</Text>
            <Text>Quantity: {item.quantity}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  title: { fontSize: 26, fontWeight: 'bold', marginBottom: 15 },
  row: {
    backgroundColor: '#f8f9fa',
    padding: 15,
    borderRadius: 10,
    margin: 10,
  },
  name: { fontSize: 16, fontWeight: 'bold' },
});

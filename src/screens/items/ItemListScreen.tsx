import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { DB } from '../../db/queries';
import Header from '../../component/Header';
import AlertModal from '../../component/AlertModal';

export default function ItemListScreen({ navigation }: any) {
  const [items, setItems] = useState<any[]>([]);
  const [showModal, setShowModal] = useState<boolean>(false);

  const loadItems = async () => {
    const res = await DB.getAll('items');
    setItems(res);
  };

  const deleteItem = async (id: number) => {
    await DB.delete('items', id);
    setShowModal(true);
    loadItems();
  };

  useEffect(() => {
    const focus = navigation.addListener('focus', loadItems);
    return focus;
  }, []);

  return (
    <View style={styles.container}>
      <Header title={'Item List'} navigation={navigation} showBack />

      <FlatList
        data={items}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <View>
              <Text style={styles.name}>{item.name}</Text>
              <Text>Price: {item.price}</Text>
              <Text>Qty: {item.quantity}</Text>
            </View>

            <TouchableOpacity onPress={() => setShowModal(true)}>
              <Text style={styles.delete}>Delete</Text>
            </TouchableOpacity>
            <AlertModal
              label="Confirm"
              body="Are you sure you want to delete item?"
              showModal={showModal}
              onClose={() => setShowModal(false)}
              action={() => deleteItem(item.id)}
            />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  title: { fontSize: 26, fontWeight: 'bold', marginBottom: 20 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#f1f3f5',
    padding: 15,
    borderRadius: 10,
    margin: 10,
  },
  name: { fontWeight: 'bold', fontSize: 16 },
  delete: { color: 'red', fontWeight: 'bold' },
});

import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Alert,
  StyleSheet,
} from 'react-native';
import { DB } from '../../db/queries';
import Header from '../../component/Header';
import { showMessage } from 'react-native-flash-message';
import AlertModal from '../../component/AlertModal';

export default function CategoryScreen({ navigation }: any) {
  const [name, setName] = useState('');
  const [editing, setEditing] = useState<number | null>(null);
  const [categories, setCategories] = useState<any[]>([]);
  const [showModal, setShowModal] = useState<boolean>(false);

  const load = async () => {
    const res = await DB.getAll('categories');
    setCategories(res);
  };

  const save = async () => {
    if (!name) {
      showMessage({
        message: 'Error:  Please enter category name',
        type: 'danger',
        position: 'bottom',
      });
      return;
    }

    if (editing) {
      await DB.update('categories', ['name'], [name], editing);
      setEditing(null);
    } else {
      await DB.insert('categories', ['name'], [name]);
    }

    setName('');
    load();
  };

  const remove = async (id: number) => {
    await DB.delete('categories', id);
    setShowModal(false);
    load();
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <View style={styles.container}>
      <Header title={'Categories'} navigation={navigation} showBack />
      <View style={styles.cardContainer}>
        <TextInput
          style={styles.input}
          placeholderTextColor={'#D8D8D8'}
          placeholder="Category name"
          value={name}
          onChangeText={setName}
        />

        <TouchableOpacity style={styles.btn} onPress={save}>
          <Text style={styles.btnText}>
            {editing ? 'Update' : 'Add'} Category
          </Text>
        </TouchableOpacity>

        <FlatList
          data={categories}
          keyExtractor={i => i.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.row}>
              <Text style={styles.name}>{item.name}</Text>

              <View style={{ flexDirection: 'row' }}>
                <TouchableOpacity
                  onPress={() => {
                    setName(item.name);
                    setEditing(item.id);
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
                body="Are you sure you want to delete category?"
                showModal={showModal}
                onClose={() => setShowModal(false)}
                action={() => remove(item.id)}
              />
            </View>
          )}
        />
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
    paddingTop: 10,
    borderRadius: 10,
    shadowOpacity: 0.2,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },
  title: { fontSize: 26, fontWeight: 'bold', marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
    color: '#272424',
  },
  btn: {
    backgroundColor: '#198754',
    padding: 14,
    borderRadius: 8,
    marginBottom: 25,
  },
  btnText: { color: '#fff', fontWeight: 'bold', textAlign: 'center' },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#f1f3f5',
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
  },
  name: { fontSize: 16, fontWeight: 'bold' },
  edit: { color: 'blue', marginRight: 20, fontWeight: 'bold' },
  delete: { color: 'red', fontWeight: 'bold' },
});

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Header from '../../component/Header';

export default function ItemMenuScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Header title={'Item Menu'} navigation={navigation} showBack={false} />
      <View style={styles.itemsContainer}>
        <TouchableOpacity
          style={styles.btn}
          onPress={() => navigation.navigate('AddItem')}
        >
          <Text style={styles.btnText}>Add Item</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.btn}
          onPress={() => navigation.navigate('ItemList')}
        >
          <Text style={styles.btnText}>Item List</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.btn}
          onPress={() => navigation.navigate('Categories')}
        >
          <Text style={styles.btnText}>Item Categories</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.btn}
          onPress={() => navigation.navigate('Inventory')}
        >
          <Text style={styles.btnText}>Inventory</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  itemsContainer: {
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
  btn: {
    backgroundColor: '#007bff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  btnText: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

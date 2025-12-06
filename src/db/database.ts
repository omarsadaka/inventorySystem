import SQLite from 'react-native-sqlite-storage';

SQLite.enablePromise(true);

export const openDB = async () => {
  return SQLite.openDatabase({ name: 'inventory.db', location: 'default' });
};

export const executeSql = async (sql: string, params: any[] = []) => {
  const db = await openDB();
  return db.executeSql(sql, params);
};
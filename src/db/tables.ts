import { executeSql } from './database';

export const createTables = async () => {
  // Users
  await executeSql(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE,
      password TEXT
    );
  `);

  // Categories
  await executeSql(`
    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT
    );
  `);

  // Items
  await executeSql(`
    CREATE TABLE IF NOT EXISTS items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      category_id INTEGER,
      price REAL,
      quantity INTEGER,
      FOREIGN KEY (category_id) REFERENCES categories(id)
    );
  `);

  // Customers
  await executeSql(`
    CREATE TABLE IF NOT EXISTS customers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      phone TEXT,
      email TEXT
    );
  `);

  // Invoices
  await executeSql(`
    CREATE TABLE IF NOT EXISTS invoices (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      invoice_number TEXT,
      customer_id INTEGER,
      date TEXT,
      total REAL,
      vat REAL,
      due REAL,
      FOREIGN KEY (customer_id) REFERENCES customers(id)
    );
  `);

  // Invoice Items
  await executeSql(`
    CREATE TABLE IF NOT EXISTS invoice_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      invoice_id INTEGER,
      item_id INTEGER,
      qty INTEGER,
      price REAL,
      amount REAL,
      FOREIGN KEY (invoice_id) REFERENCES invoices(id),
      FOREIGN KEY (item_id) REFERENCES items(id)
    );
  `);

  console.log("All tables created");
};
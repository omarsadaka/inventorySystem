import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/auth/LoginScreen';
import HomeScreen from '../screens/home/HomeScreen';
import ItemMenuScreen from '../screens/items/ItemMenuScreen';
import AddItemScreen from '../screens/items/AddItemScreen';
import ItemListScreen from '../screens/items/ItemListScreen';
import CategoryScreen from '../screens/items/CategoryScreen';
import InventoryScreen from '../screens/items/InventoryScreen';
import CustomerListScreen from '../screens/customers/CustomerListScreen';
import AddCustomerScreen from '../screens/customers/AddCustomerScreen';
import InvoiceListScreen from '../screens/transactions/InvoiceListScreen';
import CreateInvoiceScreen from '../screens/transactions/CreateInvoiceScreen';
import { BottomTabNavigator } from './BottomTabNavigator';
import SplashScreen from '../screens/auth/SplashScreen';

const Stack = createNativeStackNavigator();

const AppNavigator = () => (
  <Stack.Navigator
    initialRouteName="Splash"
    screenOptions={{ headerShown: false }}
  >
    {/* Auth */}
    <Stack.Screen name="Splash" component={SplashScreen} />
    <Stack.Screen name="Login" component={LoginScreen} />

    {/* Home */}
    {/* <Stack.Screen name="Home" component={HomeScreen} /> */}
    <Stack.Screen name={'Home'} component={BottomTabNavigator} />

    {/* Items */}
    {/* <Stack.Screen name="ItemMenu" component={ItemMenuScreen} /> */}
    <Stack.Screen name="AddItem" component={AddItemScreen} />
    <Stack.Screen name="ItemList" component={ItemListScreen} />
    <Stack.Screen name="Categories" component={CategoryScreen} />
    <Stack.Screen name="Inventory" component={InventoryScreen} />

    {/* Customers */}
    {/* <Stack.Screen name="Customers" component={CustomerListScreen} /> */}
    <Stack.Screen name="AddCustomer" component={AddCustomerScreen} />

    {/* Invoices */}
    {/* <Stack.Screen name="InvoiceList" component={InvoiceListScreen} /> */}
    <Stack.Screen name="CreateInvoice" component={CreateInvoiceScreen} />
  </Stack.Navigator>
);

export default AppNavigator;

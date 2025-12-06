import React, { useCallback, useRef, useState } from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';

import { SafeAreaView } from 'react-native-safe-area-context';

import {
  Alert,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import ItemMenuScreen from '../screens/items/ItemMenuScreen';
import InvoiceListScreen from '../screens/transactions/InvoiceListScreen';
import CustomerListScreen from '../screens/customers/CustomerListScreen';
import HomeScreen from '../screens/home/HomeScreen';

const BottomTabNavigator = () => {
  const Tab = createMaterialTopTabNavigator();
  let routes = [
    {
      component: HomeScreen,
      key: 'Home',
      name: 'Home',
      title: 'Home',
      icon: 'home',
    },
    {
      component: ItemMenuScreen,
      key: 'ItemMenu',
      name: 'ItemMenu',
      title: 'Item menu',
      icon: 'category',
    },
    {
      component: InvoiceListScreen,
      key: 'InvoiceList',
      name: 'InvoiceList',
      title: 'Invoice list',
      icon: 'paid',
    },
    {
      component: CustomerListScreen,
      key: 'Customers',
      name: 'Customers',
      title: 'Customers',
      icon: 'supervised-user-circle',
    },
  ];

  const RenderTabBar = useCallback(
    ({ state, navigation }: { state: any; navigation: any }) => {
      const tabs = routes;

      return (
        <SafeAreaView
          edges={['bottom']}
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTopLeftRadius: 10,
            borderTopRightRadius: 10,
            backgroundColor: '#fff',
            elevation: 20,
            shadowOffset: {
              width: 2,
              height: 2,
            },
            shadowOpacity: 0.3,
          }}
        >
          {tabs.map((route: any, index: number) => {
            const isFocused = state.index === index;

            const onPress = async () => {
              const event = navigation.emit({
                type: 'tabPress',
                target: route.key,
              });

              if (!isFocused && !event.defaultPrevented) {
                navigation.navigate(route.name);
              }
            };

            const onLongPress = () => {
              navigation.emit({
                type: 'tabLongPress',
                target: route.key,
              });
            };

            return (
              <TouchableOpacity
                key={index}
                activeOpacity={1}
                style={styles.tabContainer}
                onPress={onPress}
                onLongPress={onLongPress}
              >
                <View style={styles.tab}>
                  <Icon
                    name={route.icon}
                    size={30}
                    color={isFocused ? '#00a86b' : '#686868'}
                  />
                  <Text
                    style={{
                      fontSize: 14,
                      color: isFocused ? '#00a86b' : '#686868',
                    }}
                  >
                    {route.title}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </SafeAreaView>
      );
    },
    [],
  );

  return (
    <Tab.Navigator
      //   key={locale}
      initialRouteName={'Home'}
      screenOptions={{ swipeEnabled: false }}
      tabBarPosition="bottom"
      tabBar={RenderTabBar}
    >
      {routes.map(item => (
        <Tab.Screen
          name={item.name}
          component={item.component}
          listeners={{
            tabPress: e => {
              console.log('🏷️ tab pressed');
            },
          }}
        />
      ))}
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabContainer: {
    height: 75,
    flex: 1,
    alignItems: 'center',
    alignContent: 'center',
    justifyContent: 'center',
  },
  tab: {
    paddingTop: 3,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
export { BottomTabNavigator };

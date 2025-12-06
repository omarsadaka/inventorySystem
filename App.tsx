/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import {
  SafeAreaViewBase,
  StatusBar,
  StyleSheet,
  useColorScheme,
  View,
} from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/navigation/AppNavigator';
import { createTables } from './src/db/tables';
import { useEffect } from 'react';
import FlashMessage from 'react-native-flash-message';
import { FlashMsg } from './src/component/FlashMsg';
function App() {
  const isDarkMode = useColorScheme() === 'dark';

  useEffect(() => {
    createTables();
  }, []);

  const renderMessagesComponent = (msg: any) => {
    return <FlashMsg msg={msg} />;
  };
  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
      <FlashMessage
        duration={4000}
        animationDuration={500}
        autoHide={true}
        hideOnPress={true}
        position="top"
        MessageComponent={renderMessagesComponent}
      />
    </SafeAreaProvider>
  );
}

function AppContent() {
  return (
    <View style={styles.container}>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;

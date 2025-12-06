import React from 'react';
import { View, StyleSheet, Text, Dimensions } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const Header = ({
  title,
  navigation,
  showBack,
}: {
  title: string;
  navigation: any;
  showBack: boolean;
}) => {
  const { height } = Dimensions.get('window');

  const goBack = () => {
    navigation.goBack();
  };
  return (
    <View style={[styles.container, { height: height * 0.13 }]}>
      {!!showBack && (
        <Icon
          name="keyboard-arrow-left"
          size={30}
          color="white"
          onPress={goBack}
        />
      )}
      <Text style={styles.title}>{title}</Text>
    </View>
  );
};

export default Header;
const styles = StyleSheet.create({
  container: {
    width: '100%',
    flexDirection: 'row',
    backgroundColor: '#007bff',
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
    alignItems: 'flex-end',
    paddingBottom: 10,
  },
  title: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    flex: 1,
  },
});

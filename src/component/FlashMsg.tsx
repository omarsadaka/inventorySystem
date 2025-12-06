import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
import { hideMessage } from 'react-native-flash-message';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/AntDesign';

const FlashMsg = (props: any) => {
  let msg = props.msg;

  const onPressMessage = () => {
    if (msg && msg.message && msg.message.onPress) props.msg.message.onPress();
    hideMessage();
  };

  let background =
    msg.message.type === 'warning'
      ? 'orange'
      : msg.message.type === 'danger'
      ? '#f00'
      : msg.message.type === 'success'
      ? '#25D366'
      : 'orange';

  let iconName =
    msg.message.type === 'warning'
      ? 'exclamationcircleo'
      : msg.message.type === 'danger'
      ? 'closecircleo'
      : msg.message.type === 'success'
      ? 'checkcircleo'
      : 'frowno';

  return (
    <SafeAreaView
      edges={['top']}
      style={{ backgroundColor: background, width: '100%' }}
    >
      <TouchableOpacity
        style={{
          backgroundColor: background,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'flex-start',
          paddingHorizontal: '5%',
          paddingBottom: '8%',
        }}
        onPress={onPressMessage}
      >
        <Icon name={iconName} size={16} color={'#fff'} />

        <Text
          numberOfLines={0}
          style={{
            color: '#fff',
            fontSize: 16,
            textAlign: 'left',
            paddingHorizontal: 8,
          }}
        >
          {msg.message.message}
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export { FlashMsg };

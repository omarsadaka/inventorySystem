import React from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const AlertModal = ({
  showModal,
  label,
  body,
  onClose,
  action,
}: {
  showModal: boolean;
  label: string;
  body: string;
  onClose: () => void;
  action: () => void;
}) => {
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={showModal}
      onRequestClose={() => onClose()}
      style={[
        {
          borderWidth: 1,
          borderColor: 'transparent',
          alignSelf: 'center',
          margin: 0,
        },
      ]}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'android' ? undefined : 'padding'}
        contentContainerStyle={[
          {
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',
          },
        ]}
        style={styles.modalContainer}
      >
        <View style={styles.logOutContainer}>
          <Text style={styles.logOut}>{label}</Text>
          <Text style={styles.logOutHint}>{body}</Text>
          <View
            style={{
              width: '90%',
              flexDirection: 'row',
              justifyContent: 'space-around',
              marginTop: 6,
            }}
          >
            <TouchableOpacity
              style={[styles.btn, { backgroundColor: '#00CEBC' }]}
              onPress={() => action()}
            >
              <Text style={styles.btnText}>YES</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.btn, { backgroundColor: 'red' }]}
              onPress={() => onClose()}
            >
              <Text style={styles.btnText}>CANCEL</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

export default AlertModal;
const styles = StyleSheet.create({
  modalContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    width: '100%',
    backgroundColor: 'rgba(0,0,0,0.5)',
    flex: 1,
  },
  logOutContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    width: '80%',
    backgroundColor: '#fff',
    borderRadius: 15,
    paddingVertical: 10,
  },
  btn: {
    padding: 12,
    borderRadius: 10,
    flex: 1,
    marginHorizontal: 4,
  },
  btnText: { color: '#fff', fontWeight: '600', textAlign: 'center' },
  logOut: {
    color: '#003941',
    fontSize: 16,
    fontWeight: 'bold',
  },
  logOutHint: {
    color: '#000',
    fontSize: 16,
    marginVertical: 3,
    textAlign: 'center',
  },
});

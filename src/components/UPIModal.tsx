import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
} from 'react-native';
import Modal from 'react-native-modal';

type UPIApp = {
  id: string;
  name: string;
  upi: string;
};

const UPI_APPS: UPIApp[] = [
  { id: '1', name: 'Savings XX2288', upi: '9876543210@abcde' },
  { id: '2', name: 'Current XX2288', upi: 'raghavchaudhary@abcde' },
  { id: '3', name: 'Savings XX2288', upi: 'abhikansha@abcde' },
  { id: '4', name: 'Savings XX2288', upi: '9876543210943@abcde' },
];

interface UPIModalProps {
  isVisible: boolean;
  onClose: () => void;
}

const SMALL_WIDTH_DP = 320;

const UPIModal: React.FC<UPIModalProps> = ({ isVisible, onClose }) => {
  const { width } = useWindowDimensions();
  const isSmall = width <= SMALL_WIDTH_DP;


  const renderUPI = (upi: string) => {
    const atIndex = upi.indexOf('@');
    const local = atIndex > -1 ? upi.slice(0, atIndex) : upi;
    const domain = atIndex > -1 ? upi.slice(atIndex) : '';

    return (
      <View style={styles.upiLine}>
        <Text
          style={[
            styles.localPart,
            isSmall && styles.localPartSmall,
          ]}
          numberOfLines={1}
          ellipsizeMode="tail"
        >
          {local}
        </Text>

        {!!domain && (
          <Text style={styles.domain} numberOfLines={1}>
            {domain}
          </Text>
        )}
      </View>
    );
  };

  return (
    <Modal
      isVisible={isVisible}
      onBackdropPress={onClose}
      onBackButtonPress={onClose}
      swipeDirection={['down']}
      onSwipeComplete={onClose}
      style={styles.modal}
    >
      <View style={styles.container}>
        <View style={styles.handle} />

        <View style={{ gap: 4 }}>
          <Text style={styles.title}>Your UPI IDs</Text>
          <Text style={styles.subtitle}>Tap on UPI ID copy</Text>
        </View>

        <View style={styles.appsContainer}>
          {UPI_APPS.map(app => (
            <TouchableOpacity
              key={app.id}
              activeOpacity={0.7}
              style={styles.appRow}
            >
              <View
                style={[styles.iconBubble, { backgroundColor: "#f93838" }]}
              />

              <View style={styles.rowContent}>
                <Text style={styles.appName}>{app.name}</Text>
                {renderUPI(app.upi)}
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modal: {
    justifyContent: 'flex-end',
    margin: 0,
  },
  container: {
    backgroundColor: '#eee',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    gap: 24,
  },
  handle: {
    width: 60,
    height: 5,
    borderRadius: 20,
    backgroundColor: '#aaa',
    alignSelf: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#333',
  },
  subtitle: {
    fontSize: 14,
    color: '#333',
  },

  appsContainer: {
    gap: 8,
  },

  appRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fcfcfc',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 20,
    gap: 8,
  },

  iconBubble: {
    width: 20,
    height: 20,
    borderRadius: 20,
  },

  rowContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    minWidth: 0,
    gap: 16,
  },

  appName: {
    fontSize: 14,
    color: '#111',
    flexShrink: 0,
  },

  upiLine: {
    flexDirection: 'row',
    alignItems: 'center',
    flexGrow: 1,
    flexShrink: 1,
    minWidth: 0,
    justifyContent: 'flex-end',
  },

  localPart: {
    fontSize: 14,
    color: '#666',
    flexShrink: 1,
    minWidth: 0,
  },

  localPartSmall: {
    maxWidth: '55%',
  },

  domain: {
    fontSize: 14,
    color: '#666',
    flexShrink: 0,
  },
});

export default UPIModal;

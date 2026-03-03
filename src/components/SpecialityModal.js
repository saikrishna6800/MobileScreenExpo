import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Modal,
  Dimensions,
} from 'react-native';
import { ChevronLeft, Stethoscope } from 'lucide-react-native';
import { ICON_MAP } from '../constants/data';

const { width } = Dimensions.get('window');

const SpecialityModal = ({ visible, onClose, data }) => {
  return (
    <Modal
      animationType="slide"
      transparent={false}
      visible={visible}
      onRequestClose={onClose}
    >
      <SafeAreaView style={styles.modalContainer}>
        <View style={styles.modalHeaderGrid}>
          <TouchableOpacity onPress={onClose} style={styles.modalBackButton}>
            <ChevronLeft color="#0F172A" size={28} />
          </TouchableOpacity>
          <Text style={styles.modalTitleGrid}>Speciality</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView contentContainerStyle={styles.specialityGridContent}>
          <View style={styles.specialityGrid}>
            {data.map((item) => {
              const IconComponent = ICON_MAP[item.icon] || Stethoscope;
              return (
                <TouchableOpacity key={item.id} style={[styles.specialityGridCard, { backgroundColor: item.color }]}>
                  <View style={styles.specialityIconWrapper}>
                    <IconComponent color={item.iconColor} size={32} />
                  </View>
                  <Text style={styles.specialityName}>{item.name}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  modalHeaderGrid: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    height: 60,
  },
  modalTitleGrid: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0F172A',
  },
  modalBackButton: {
    padding: 8,
  },
  specialityGridContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40,
  },
  specialityGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  specialityGridCard: {
    width: (width - 55) / 2,
    paddingVertical: 20,
    paddingHorizontal: 15,
    borderRadius: 20,
    marginBottom: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  specialityIconWrapper: {
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    padding: 12,
    borderRadius: 16,
    marginBottom: 10,
  },
  specialityName: {
    fontSize: 12,
    fontWeight: '500',
    color: '#1E293B',
    textAlign: 'center',
  },
});

export default SpecialityModal;

import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Modal,
  Dimensions,
} from 'react-native';
import { Mars, Venus } from 'lucide-react-native';

const { height } = Dimensions.get('window');

const FilterModal = ({ visible, onClose }) => {
  const [availability, setAvailability] = useState('Today');
  const [gender, setGender] = useState('Female');
  const [distance, setDistance] = useState('Within 5 km');
  const [experience, setExperience] = useState('10+ years');

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <TouchableOpacity style={styles.modalBackdrop} activeOpacity={1} onPress={onClose} />
        <View style={styles.modalContent}>
          <View style={styles.modalHandle} />
          
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Filter</Text>
            <TouchableOpacity onPress={onClose}>
              <Text style={styles.clearAll}>Clear All</Text>
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.modalScroll}>
            {/* Availability */}
            <Text style={styles.filterLabel}>Availability</Text>
            <View style={styles.filterRow}>
              {['Today', 'Tomorrow', 'Next 7 Days'].map(item => (
                <TouchableOpacity 
                  key={item} 
                  style={[styles.filterChip, availability === item && styles.activeChip]}
                  onPress={() => setAvailability(item)}
                >
                  <Text style={[styles.filterChipText, availability === item && styles.activeChipText]}>{item}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Gender */}
            <Text style={styles.filterLabel}>Gender</Text>
            <View style={styles.filterRow}>
              <TouchableOpacity 
                style={[styles.genderButton, gender === 'Male' && styles.activeGenderButton]}
                onPress={() => setGender('Male')}
              >
                <Mars color={gender === 'Male' ? '#FFF' : '#64748B'} size={20} />
                <Text style={[styles.genderText, gender === 'Male' && styles.activeGenderText]}>Male</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.genderButton, gender === 'Female' && styles.activeGenderButton]}
                onPress={() => setGender('Female')}
              >
                <Venus color={gender === 'Female' ? '#FFF' : '#64748B'} size={20} />
                <Text style={[styles.genderText, gender === 'Female' && styles.activeGenderText]}>Female</Text>
              </TouchableOpacity>
            </View>

            {/* Price */}
            <View style={styles.priceHeader}>
              <Text style={styles.filterLabel}>Price</Text>
              <Text style={styles.priceRange}>$40 - $120</Text>
            </View>
            <View style={styles.sliderContainer}>
              <View style={styles.sliderTrack}>
                <View style={styles.sliderHighlight} />
                <View style={styles.sliderThumb} />
              </View>
              <View style={styles.sliderLabels}>
                <Text style={styles.sliderLimit}>$0</Text>
                <Text style={styles.sliderLimit}>$200+</Text>
              </View>
            </View>

            {/* Distance */}
            <Text style={styles.filterLabel}>Distance</Text>
            <View style={styles.filterRow}>
              {['Within 5 km', '10 km', '20 km'].map(item => (
                <TouchableOpacity 
                  key={item} 
                  style={[styles.filterChip, distance === item && styles.activeChip]}
                  onPress={() => setDistance(item)}
                >
                  <Text style={[styles.filterChipText, distance === item && styles.activeChipText]}>{item}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Experience */}
            <Text style={styles.filterLabel}>Experience</Text>
            <View style={styles.filterRow}>
              {['5+ years', '10+ years', '15+ years'].map(item => (
                <TouchableOpacity 
                  key={item} 
                  style={[styles.filterChip, experience === item && styles.activeChip]}
                  onPress={() => setExperience(item)}
                >
                  <Text style={[styles.filterChipText, experience === item && styles.activeChipText]}>{item}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity style={styles.applyButton} onPress={onClose}>
              <Text style={styles.applyButtonText}>Apply Filters</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalBackdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    backgroundColor: '#FFF',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingTop: 12,
    maxHeight: height * 0.85,
  },
  modalHandle: {
    width: 40,
    height: 4,
    backgroundColor: '#E2E8F0',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 25,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0F172A',
  },
  clearAll: {
    fontSize: 16,
    color: '#2563EB',
    fontWeight: '600',
  },
  modalScroll: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  filterLabel: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 16,
  },
  filterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 24,
  },
  filterChip: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 16,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#F1F5F9',
    marginRight: 10,
    marginBottom: 10,
  },
  activeChip: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  filterChipText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#64748B',
  },
  activeChipText: {
    color: '#FFF',
  },
  genderButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 16,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#F1F5F9',
    flex: 1,
    marginRight: 10,
  },
  activeGenderButton: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  genderText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#64748B',
    marginLeft: 8,
  },
  activeGenderText: {
    color: '#FFF',
  },
  priceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  priceRange: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2563EB',
  },
  sliderContainer: {
    marginBottom: 30,
  },
  sliderTrack: {
    height: 6,
    backgroundColor: '#F1F5F9',
    borderRadius: 3,
    position: 'relative',
    justifyContent: 'center',
  },
  sliderHighlight: {
    width: '60%',
    height: '100%',
    backgroundColor: '#2563EB',
    position: 'absolute',
    left: '10%',
  },
  sliderThumb: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FFF',
    borderWidth: 2,
    borderColor: '#2563EB',
    position: 'absolute',
    left: '65%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  sliderLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  sliderLimit: {
    fontSize: 14,
    color: '#94A3B8',
    fontWeight: '600',
  },
  applyButton: {
    backgroundColor: '#2563EB',
    borderRadius: 20,
    height: 64,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  applyButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFF',
  },
});

export default FilterModal;

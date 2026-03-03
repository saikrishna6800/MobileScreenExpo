import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Image,
  SafeAreaView,
} from 'react-native';
import { 
  ChevronLeft, 
  Search, 
  SlidersHorizontal, 
  Stethoscope, 
  AlertCircle, 
  RefreshCw, 
  Star, 
  Navigation 
} from 'lucide-react-native';
import { ICON_MAP, SYMPTOMS, DOCTORS } from '../constants/data';
import FilterModal from './FilterModal';
import SpecialityModal from './SpecialityModal';

const DoctorLookupScreen = ({ 
  onBack, 
  filterVisible, 
  setFilterVisible, 
  specialityVisible, 
  setSpecialityVisible, 
  specialities, 
  loading, 
  error, 
  fetchSpecialities,
  onBookDoctor
}) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <ChevronLeft color="#0F172A" size={28} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Look for a doctor</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchInputWrapper}>
            <Search color="#94A3B8" size={20} style={styles.searchIcon} />
            <TextInput 
              placeholder="Search for: doctors" 
              placeholderTextColor="#94A3B8"
              style={styles.searchInput}
            />
          </View>
          <TouchableOpacity 
            style={styles.filterButton}
            onPress={() => setFilterVisible(true)}
          >
            <SlidersHorizontal color="#0F172A" size={20} />
          </TouchableOpacity>
        </View>

        {/* Speciality Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Speciality</Text>
          <TouchableOpacity onPress={() => setSpecialityVisible(true)}>
            <Text style={styles.seeAll}>See all</Text>
          </TouchableOpacity>
        </View>

        {loading ? (
          <View style={styles.loadingContainer}>
            <RefreshCw color="#2563EB" size={24} style={styles.spinning} />
            <Text style={styles.loadingText}>Loading specialities...</Text>
          </View>
        ) : (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.specialityList}>
            {specialities.slice(0, 4).map((item) => {
              const IconComponent = ICON_MAP[item.icon] || Stethoscope;
              return (
                <TouchableOpacity key={item.id} style={[styles.specialityCard, { backgroundColor: item.color }]}>
                  <View style={styles.specialityIconWrapper}>
                    <IconComponent color={item.iconColor} size={24} />
                  </View>
                  <Text style={styles.specialityName}>{item.name}</Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        )}

        {error && !loading && (
          <TouchableOpacity style={styles.errorBanner} onPress={fetchSpecialities}>
            <AlertCircle color="#EF4444" size={16} />
            <Text style={styles.errorText}>API offline. Tap to retry.</Text>
            <RefreshCw color="#64748B" size={14} style={{ marginLeft: 'auto' }} />
          </TouchableOpacity>
        )}

        {/* Common Symptoms Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Common symptoms</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.symptomsList}>
          {SYMPTOMS.map((item) => (
            <TouchableOpacity key={item.id} style={styles.symptomChip}>
              <item.icon color="#64748B" size={18} style={styles.symptomIcon} />
              <Text style={styles.symptomText}>{item.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Recommended Doctors Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recommended Doctors</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>See all</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.doctorsList}>
          {DOCTORS.map((doctor) => (
            <TouchableOpacity key={doctor.id} style={styles.doctorCard}>
              <Image source={doctor.image} style={styles.doctorImage} />
              <View style={styles.doctorInfo}>
                <Text style={styles.doctorName}>{doctor.name}</Text>
                <Text style={styles.doctorSub}>{doctor.speciality} • {doctor.hospital}</Text>
                
                <View style={styles.doctorMeta}>
                  <View style={styles.ratingBadge}>
                    <Star color="#FBBF24" fill="#FBBF24" size={14} />
                    <Text style={styles.ratingText}>{doctor.rating} </Text>
                    <Text style={styles.reviewText}>({doctor.reviews})</Text>
                  </View>
                  <View style={styles.distanceBadge}>
                    <Navigation color="#64748B" size={14} />
                    <Text style={styles.distanceText}>{doctor.distance}</Text>
                  </View>
                </View>
              </View>
              <TouchableOpacity 
                style={styles.bookButton}
                onPress={() => onBookDoctor(doctor)}
              >
                <Text style={styles.bookText}>Book</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Filter Modal */}
      <FilterModal 
        visible={filterVisible} 
        onClose={() => setFilterVisible(false)} 
      />

      {/* Speciality See All Modal */}
      <SpecialityModal 
        visible={specialityVisible} 
        onClose={() => setSpecialityVisible(false)} 
        data={specialities}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 5,
    paddingBottom: 5,
  },
  backButton: {
    paddingTop: 50, 
    padding: 8,
    marginLeft: -8,
  },
  headerTitle: {
    paddingTop: 40,
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
    marginLeft: 5,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  searchContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 18,
  },
  searchInputWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F5F9',
    borderRadius: 16,
    paddingHorizontal: 15,
    height: 46,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#0F172A',
  },
  filterButton: {
    backgroundColor: '#F1F5F9',
    width: 46,
    height: 46,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 15,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
  },
  seeAll: {
    fontSize: 14,
    color: '#2563EB',
    fontWeight: '600',
  },
  specialityList: {
    paddingLeft: 20,
    marginBottom: 30,
  },
  specialityCard: {
    width: 100,
    height: 100,
    borderRadius: 24,
    padding: 10,
    marginRight: 15,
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
  symptomsList: {
    paddingLeft: 20,
    marginBottom: 30,
  },
  symptomChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 50,
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  symptomIcon: {
    marginRight: 8,
  },
  symptomText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#475569',
  },
  doctorsList: {
    paddingHorizontal: 20,
  },
  doctorCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 15,
    elevation: 3,
  },
  doctorImage: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#F1F5F9',
  },
  doctorInfo: {
    flex: 1,
    marginLeft: 15,
  },
  doctorName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 4,
  },
  doctorSub: {
    fontSize: 13,
    color: '#64748B',
    marginBottom: 8,
  },
  doctorMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFBEB',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    marginRight: 10,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#F59E0B',
    marginLeft: 4,
  },
  reviewText: {
    fontSize: 12,
    color: '#94A3B8',
    fontWeight: '500',
  },
  distanceBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  distanceText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
    marginLeft: 4,
  },
  bookButton: {
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
  },
  bookText: {
    color: '#2563EB',
    fontWeight: '600',
    fontSize: 14,
  },
  loadingContainer: {
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    borderRadius: 24,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 14,
    color: '#64748B',
    fontWeight: '500',
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF2F2',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    marginHorizontal: 20,
    marginBottom: 30,
    marginTop: -15,
  },
  errorText: {
    fontSize: 12,
    color: '#EF4444',
    fontWeight: '600',
    marginLeft: 8,
  },
});

export default DoctorLookupScreen;

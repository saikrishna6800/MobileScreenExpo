import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Image,
  SafeAreaView,
  TextInput,
  Dimensions,
} from 'react-native';
import { 
  ChevronLeft, 
  Heart, 
  MapPin, 
  Clock, 
  Video, 
  Home, 
  ChevronRight,
  Hospital,
  Zap,
} from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { CLINICS, DATES, TIME_SLOTS, QUICK_TAGS } from '../constants/data';

const { width } = Dimensions.get('window');

const BookingScreen = ({ onBack, onConfirm, doctor }) => {
  const [selectedClinic, setSelectedClinic] = useState(1);
  const [mode, setMode] = useState('In-Clinic');
  const [selectedDate, setSelectedDate] = useState('13');
  const [selectedTime, setSelectedTime] = useState('09:30 AM');
  const [symptoms, setSymptoms] = useState('');
  const [selectedTag, setSelectedTag] = useState('PCOD');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconBtn} onPress={onBack}>
          <ChevronLeft color="#0F172A" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>BOOKING</Text>
        <TouchableOpacity style={styles.iconBtn}>
          <Heart color="#0F172A" size={24} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Doctor Info */}
        <View style={styles.doctorInfoRow}>
          <View style={styles.doctorTexts}>
            <Text style={styles.doctorName}>{doctor?.name || 'Dr. Kishore Karumanchi'}</Text>
            <Text style={styles.doctorSub}>{doctor?.speciality || 'Nutrition & Dietetics Specialist'}</Text>
          </View>
          <TouchableOpacity style={styles.circleBtn}>
            <ChevronRight color="#2563EB" size={20} />
          </TouchableOpacity>
        </View>

        {/* Clinic Selection */}
        <Text style={styles.sectionLabel}>SELECT CLINIC</Text>
        {CLINICS.map(clinic => (
          <TouchableOpacity 
            key={clinic.id} 
            style={[styles.clinicCard, selectedClinic === clinic.id && styles.activeClinicCard]}
            onPress={() => setSelectedClinic(clinic.id)}
          >
            <View style={styles.hospitalIconBg}>
              <Hospital color="#2563EB" size={24} />
            </View>
            <View style={styles.clinicInfo}>
              <View style={styles.clinicHeader}>
                <Text style={styles.clinicName}>{clinic.name}</Text>
                <View style={styles.distanceBadge}>
                  <MapPin color="#2563EB" size={12} />
                  <Text style={styles.distanceText}>{clinic.distance}</Text>
                </View>
              </View>
              <Text style={styles.clinicLoc}>{clinic.location}</Text>
            </View>
            {selectedClinic === clinic.id && (
              <View style={styles.checkCircle}>
                <LinearGradient colors={['#2563EB', '#1D4ED8']} style={styles.checkGrad}>
                  <Text style={styles.checkMark}>✓</Text>
                </LinearGradient>
              </View>
            )}
          </TouchableOpacity>
        ))}

        {/* Consultation Mode */}
        <Text style={styles.sectionLabel}>CONSULTATION MODE</Text>
        <View style={styles.modeToggle}>
          <TouchableOpacity 
            style={[styles.modeBtn, mode === 'In-Clinic' && styles.activeModeBtn]}
            onPress={() => setMode('In-Clinic')}
          >
            <Home color={mode === 'In-Clinic' ? '#FFF' : '#64748B'} size={20} />
            <Text style={[styles.modeText, mode === 'In-Clinic' && styles.activeModeText]}>In-Clinic</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.modeBtn, mode === 'Online' && styles.activeModeBtn]}
            onPress={() => setMode('Online')}
          >
            <Video color={mode === 'Online' ? '#FFF' : '#64748B'} size={20} />
            <Text style={[styles.modeText, mode === 'Online' && styles.activeModeText]}>Online</Text>
          </TouchableOpacity>
        </View>

        {/* Date Selector */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionLabel}>SELECT DATE</Text>
          <Text style={styles.monthText}>September 2024</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.dateList}>
          {DATES.map(item => (
            <TouchableOpacity 
              key={item.date} 
              style={[styles.dateCard, selectedDate === item.date && styles.activeDateCard]}
              onPress={() => setSelectedDate(item.date)}
            >
              <Text style={[styles.dateDay, selectedDate === item.date && styles.activeDayText]}>{item.day}</Text>
              <Text style={[styles.dateNum, selectedDate === item.date && styles.activeNumText]}>{item.date}</Text>
              {selectedDate === item.date && <View style={styles.activeDot} />}
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Time Selector */}
        <View style={styles.timeSection}>
          <View style={styles.timeHeader}>
            <Clock color="#2563EB" size={16} />
            <Text style={styles.timeLabel}>MORNING</Text>
          </View>
          <View style={styles.timeGrid}>
            {TIME_SLOTS.morning.map(time => (
              <TouchableOpacity 
                key={time} 
                style={[styles.timeSlot, selectedTime === time && styles.activeTimeSlot]}
                onPress={() => setSelectedTime(time)}
              >
                <Text style={[styles.timeText, selectedTime === time && styles.activeTimeText]}>{time}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={[styles.timeHeader, { marginTop: 20 }]}>
            <Clock color="#2563EB" size={16} />
            <Text style={styles.timeLabel}>AFTERNOON</Text>
          </View>
          <View style={styles.timeGrid}>
            {TIME_SLOTS.afternoon.map(time => (
              <TouchableOpacity 
                key={time} 
                style={[styles.timeSlot, selectedTime === time && styles.activeTimeSlot]}
                onPress={() => setSelectedTime(time)}
              >
                <Text style={[styles.timeText, selectedTime === time && styles.activeTimeText]}>{time}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Symptoms */}
        <View style={styles.symptomsHeader}>
          <Clock color="#2563EB" size={16} />
          <Text style={styles.sectionLabel}>SYMPTOMS</Text>
        </View>
        <TextInput
          style={styles.symptomsInput}
          placeholder="Describe your symptoms..."
          multiline
          value={symptoms}
          onChangeText={setSymptoms}
        />

        {/* Quick Tags */}
        <Text style={styles.quickLabel}>QUICK TAG</Text>
        <View style={styles.tagList}>
          {QUICK_TAGS.map(tag => (
            <TouchableOpacity 
              key={tag} 
              style={[styles.tagChip, selectedTag === tag && styles.activeTagChip]}
              onPress={() => setSelectedTag(tag)}
            >
              <Text style={[styles.tagText, selectedTag === tag && styles.activeTagText]}>{tag}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <View>
          <Text style={styles.totalLabel}>TOTAL AMOUNT</Text>
          <Text style={styles.totalPrice}>$150.00</Text>
        </View>
        <TouchableOpacity style={styles.confirmBtn} onPress={() => onConfirm({
          doctor, clinic: selectedClinic, date: selectedDate, time: selectedTime, mode
        })}>
          <Text style={styles.confirmBtnText}>CONFIRM BOOKING</Text>
          <Zap color="#FFF" size={18} fill="#FFF" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFBFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    height: 60,
  },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  headerTitle: {
    fontSize: 12,
    fontWeight: '800',
    color: '#94A3B8',
    letterSpacing: 2,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  doctorInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 20,
  },
  doctorName: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
  },
  doctorSub: {
    fontSize: 13,
    color: '#2563EB',
    fontWeight: '600',
    marginTop: 4,
  },
  circleBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#EFF6FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '800',
    color: '#64748B',
    letterSpacing: 1,
    marginBottom: 16,
    marginTop: 10,
  },
  clinicCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  activeClinicCard: {
    borderColor: '#2563EB',
    backgroundColor: '#F0F7FF',
  },
  hospitalIconBg: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#EFF6FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  clinicInfo: {
    flex: 1,
  },
  clinicHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  clinicName: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1E293B',
  },
  distanceBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DBEAFE',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  distanceText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#2563EB',
  },
  clinicLoc: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 4,
  },
  checkCircle: {
    position: 'absolute',
    right: 16,
    bottom: 16,
  },
  checkGrad: {
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkMark: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '800',
  },
  modeToggle: {
    flexDirection: 'row',
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    padding: 6,
    marginBottom: 24,
  },
  modeBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
  },
  activeModeBtn: {
    backgroundColor: '#2563EB',
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  modeText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#64748B',
  },
  activeModeText: {
    color: '#FFF',
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  monthText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#2563EB',
  },
  dateList: {
    marginBottom: 24,
  },
  dateCard: {
    width: 68,
    height: 94,
    backgroundColor: '#FFF',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  activeDateCard: {
    borderColor: '#2563EB',
    backgroundColor: '#EFF6FF',
  },
  dateDay: {
    fontSize: 11,
    fontWeight: '800',
    color: '#94A3B8',
    marginBottom: 8,
  },
  dateNum: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1E293B',
  },
  activeDayText: { color: '#2563EB' },
  activeNumText: { color: '#1E293B' },
  activeDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#2563EB',
    position: 'absolute',
    bottom: 12,
  },
  timeSection: {
    marginBottom: 24,
  },
  timeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  timeLabel: {
    fontSize: 11,
    fontWeight: '800',
    color: '#64748B',
    letterSpacing: 1,
  },
  timeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  timeSlot: {
    width: (width - 64) / 3,
    height: 48,
    backgroundColor: '#FFF',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  activeTimeSlot: {
    borderColor: '#2563EB',
    backgroundColor: '#EFF6FF',
  },
  timeText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1E293B',
  },
  activeTimeText: {
    color: '#2563EB',
  },
  symptomsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  symptomsInput: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 16,
    height: 120,
    textAlignVertical: 'top',
    borderWidth: 1,
    borderColor: '#F1F5F9',
    marginBottom: 20,
  },
  quickLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: '#94A3B8',
    marginBottom: 12,
  },
  tagList: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20,
  },
  tagChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  activeTagChip: {
    borderColor: '#2563EB',
    backgroundColor: '#EFF6FF',
  },
  tagText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#64748B',
  },
  activeTagText: {
    color: '#2563EB',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFF',
    paddingHorizontal: 20,
    paddingVertical: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  totalLabel: {
    fontSize: 9,
    fontWeight: '800',
    color: '#94A3B8',
    letterSpacing: 1,
  },
  totalPrice: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0F172A',
    marginTop: 4,
  },
  confirmBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2563EB',
    paddingHorizontal: 24,
    paddingVertical: 18,
    borderRadius: 16,
    gap: 8,
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  confirmBtnText: {
    color: '#FFF',
    fontSize: 15,
    fontWeight: '800',
  },
});

export default BookingScreen;

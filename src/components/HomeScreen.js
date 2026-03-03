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
  Dimensions,
} from 'react-native';
import { 
  Bell, 
  Search, 
  Clock, 
  MapPin, 
  Navigation, 
  CalendarDays, 
  FileText, 
  MessageSquare, 
  Stethoscope, 
  Star, 
  ChevronRight 
} from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { WELLNESS_TIPS } from '../constants/data';

const { width } = Dimensions.get('window');

const HomeScreen = ({ onBookPress }) => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Home Header */}
        <View style={styles.homeHeader}>
          <View style={styles.userInfo}>
            <Image source={require('../../assets/alex.png')} style={styles.avatar} />
            <View>
              <Text style={styles.welcomeText}>WELCOME BACK</Text>
              <Text style={styles.userNameHeader}>Good morning, Alex</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.notifButton}>
            <Bell color="#0F172A" size={24} />
            <View style={styles.notifDot} />
          </TouchableOpacity>
        </View>

        {/* Home Search */}
        <View style={styles.homeSearchContainer}>
          <Search color="#94A3B8" size={20} />
          <TextInput 
            placeholder="Search doctors, clinics, or services" 
            placeholderTextColor="#94A3B8"
            style={styles.homeSearchInput}
          />
        </View>

        {/* Upcoming Appointment */}
        <Text style={styles.homeSectionLabel}>UPCOMING APPOINTMENT</Text>
        <LinearGradient
          colors={['#064E3B', '#065F46']}
          style={styles.appointmentCard}
        >
          <View style={styles.appointmentHeader}>
            <View>
              <Text style={styles.aptDocName}>Dr. Sarah Jenkins</Text>
              <Text style={styles.aptTitle}>General Checkup</Text>
            </View>
            <View style={styles.tomorrowBadge}>
              <Text style={styles.tomorrowText}>Tomorrow</Text>
            </View>
          </View>
          <View style={styles.aptMetaRow}>
            <View style={styles.aptMetaItem}>
              <Clock color="#FFF" size={16} />
              <Text style={styles.aptMetaText}>09:30 AM</Text>
            </View>
            <View style={styles.aptMetaItem}>
              <MapPin color="#FFF" size={16} />
              <Text style={styles.aptMetaText}>Central Clinic</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.directionsBtn}>
            <Navigation color="#064E3B" size={16} style={{ transform: [{ rotate: '45deg' }] }} />
            <Text style={styles.directionsText}>Get Directions</Text>
          </TouchableOpacity>
        </LinearGradient>

        {/* Action Grid */}
        <View style={styles.actionGrid}>
          <View style={styles.actionRow}>
            <TouchableOpacity style={styles.actionItem} onPress={onBookPress}>
              <View style={[styles.actionIconBg, { backgroundColor: '#E0F2FE' }]}>
                <CalendarDays color="#0EA5E9" size={24} />
              </View>
              <Text style={styles.actionLabel}>Book Appointment</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionItem}>
              <View style={[styles.actionIconBg, { backgroundColor: '#F0FDF4' }]}>
                <FileText color="#22C55E" size={24} />
              </View>
              <Text style={styles.actionLabel}>My Records</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.actionRow}>
            <TouchableOpacity style={styles.actionItem}>
              <View style={[styles.actionIconBg, { backgroundColor: '#FEF2F2' }]}>
                <MessageSquare color="#EF4444" size={24} />
              </View>
              <Text style={styles.actionLabel}>Consult Online</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionItem}>
              <View style={[styles.actionIconBg, { backgroundColor: '#FDF4FF' }]}>
                <Stethoscope color="#D946EF" size={24} />
              </View>
              <Text style={styles.actionLabel}>Order Lab Tests</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Wellness Tips */}
        <View style={styles.homeSectionHeader}>
          <Text style={styles.homeSectionTitle}>Wellness Tips</Text>
          <Text style={styles.homeSeeAll}>See All</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.wellnessList}>
          {WELLNESS_TIPS.map(tip => (
            <TouchableOpacity key={tip.id} style={styles.tipCard}>
              <Image source={tip.image} style={styles.tipImage} />
              <LinearGradient
                colors={['transparent', 'rgba(0,0,0,0.8)']}
                style={styles.tipOverlay}
              >
                <View style={styles.tagBadge}>
                  <Text style={styles.tagText}>{tip.tag}</Text>
                </View>
                <Text style={styles.tipTitle}>{tip.title}</Text>
              </LinearGradient>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Top Specialist */}
        <Text style={styles.homeSectionTitle}>Top Rated Specialist</Text>
        <TouchableOpacity style={styles.specialistCardHome}>
          <Image source={require('../../assets/elena.png')} style={styles.specialistImg} />
          <View style={styles.specialistInfoHome}>
            <Text style={styles.specialistNameHome}>Dr. Elena Rodriguez</Text>
            <Text style={styles.specialistSubHome}>Cardiologist • 12 yrs exp.</Text>
            <View style={styles.specialistRatingHome}>
              <Star color="#FBBF24" fill="#FBBF24" size={14} />
              <Text style={styles.ratingTextHome}>4.9 (120 reviews)</Text>
            </View>
          </View>
          <View style={styles.arrowCircle}>
            <ChevronRight color="#0F172A" size={20} />
          </View>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  scrollContent: {
    paddingBottom: 100,
  },
  homeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
    marginBottom: 20,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
    borderWidth: 2,
    borderColor: '#E2E8F0',
  },
  welcomeText: {
    fontSize: 11,
    color: '#94A3B8',
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  userNameHeader: {
    fontSize: 20,
    fontWeight: '800',
    color: '#064E3B',
    marginTop: 2,
  },
  notifButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  notifDot: {
    position: 'absolute',
    top: 14,
    right: 14,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#10B981',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  homeSearchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    paddingHorizontal: 16,
    height: 56,
    borderRadius: 12,
    marginBottom: 25,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  homeSearchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 14,
    color: '#0F172A',
  },
  homeSectionLabel: {
    fontSize: 11,
    color: '#94A3B8',
    fontWeight: '800',
    letterSpacing: 1,
    marginHorizontal: 20,
    marginBottom: 15,
  },
  appointmentCard: {
    marginHorizontal: 20,
    padding: 24,
    borderRadius: 28,
    marginBottom: 30,
    shadowColor: '#064E3B',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 15,
    elevation: 8,
  },
  appointmentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  aptDocName: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 14,
    fontWeight: '600',
  },
  aptTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '800',
    marginTop: 4,
  },
  tomorrowBadge: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  tomorrowText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  aptMetaRow: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 24,
  },
  aptMetaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  aptMetaText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
  },
  directionsBtn: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 24,
    gap: 8,
  },
  directionsText: {
    color: '#064E3B',
    fontSize: 15,
    fontWeight: '700',
  },
  actionGrid: {
    paddingHorizontal: 20,
    gap: 16,
    marginBottom: 30,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 16,
  },
  actionItem: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 24,
    alignItems: 'flex-start',
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  actionIconBg: {
    width: 48,
    height: 48,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  actionLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0F172A',
    width: '80%',
  },
  homeSectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  homeSectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
    marginHorizontal: 20,
    marginBottom: 15,
  },
  homeSeeAll: {
    fontSize: 13,
    color: '#10B981',
    fontWeight: '700',
  },
  wellnessList: {
    paddingLeft: 20,
    paddingRight: 10,
    marginBottom: 30,
  },
  tipCard: {
    width: width * 0.75,
    height: 180,
    borderRadius: 24,
    overflow: 'hidden',
    marginRight: 15,
  },
  tipImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  tipOverlay: {
    ...StyleSheet.absoluteFillObject,
    padding: 20,
    justifyContent: 'flex-end',
  },
  tagBadge: {
    backgroundColor: 'rgba(16, 185, 129, 0.8)',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    marginBottom: 8,
  },
  tagText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
  },
  tipTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
    lineHeight: 22,
  },
  specialistCardHome: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    padding: 16,
    borderRadius: 24,
    marginBottom: 100,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  specialistImg: {
    width: 60,
    height: 60,
    borderRadius: 16,
    marginRight: 16,
  },
  specialistInfoHome: {
    flex: 1,
  },
  specialistNameHome: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
  },
  specialistSubHome: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 2,
    fontWeight: '500',
  },
  specialistRatingHome: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
    gap: 4,
  },
  ratingTextHome: {
    fontSize: 11,
    color: '#F59E0B',
    fontWeight: '700',
  },
  arrowCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default HomeScreen;

import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
} from 'react-native';
import { 
  ChevronLeft, 
  ChevronRight,
  Calendar,
  MapPin,
  CreditCard,
  Ticket,
} from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

const ReviewBookingScreen = ({ onBack, onPay, doctor, details }) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconBtn} onPress={onBack}>
          <ChevronLeft color="#0F172A" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>REVIEW BOOKING</Text>
        <View style={{ width: 44 }} />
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

        {/* Appointment Details */}
        <Text style={styles.sectionLabel}>APPOINTMENT DETAILS</Text>
        <View style={styles.detailsCard}>
          <View style={styles.detailItem}>
            <View style={styles.detailIconBg}>
              <Calendar color="#2563EB" size={20} />
            </View>
            <View>
              <Text style={styles.detailLabel}>DATE & TIME</Text>
              <Text style={styles.detailValue}>Tuesday, 13 Sep • 09:30 AM</Text>
            </View>
          </View>
          <View style={[styles.detailItem, { marginTop: 20 }]}>
            <View style={styles.detailIconBg}>
              <MapPin color="#2563EB" size={20} />
            </View>
            <View>
              <Text style={styles.detailLabel}>CLINIC LOCATION</Text>
              <Text style={styles.detailValue}>Kondapur Clinic, Hyderabad</Text>
              <Text style={styles.detailSubValue}>2nd Floor, Whitefields Road</Text>
            </View>
          </View>
        </View>

        {/* Apply Coupon */}
        <Text style={styles.sectionLabel}>APPLY COUPON</Text>
        <View style={styles.couponInputWrapper}>
          <TextInput 
            style={styles.couponInput} 
            placeholder="Enter coupon code" 
            placeholderTextColor="#94A3B8"
          />
          <TouchableOpacity style={styles.verifyBtn}>
            <Text style={styles.verifyBtnText}>Verify</Text>
          </TouchableOpacity>
        </View>

        {/* Available Offers */}
        <Text style={styles.sectionLabel}>AVAILABLE OFFERS</Text>
        <View style={styles.offerCard}>
          <View style={styles.offerInfo}>
            <View style={styles.offerIconBg}>
              <Ticket color="#10B981" size={20} />
            </View>
            <View>
              <Text style={styles.offerCode}>HEALTH20</Text>
              <Text style={styles.offerDesc}>Get 20% off on first booking</Text>
            </View>
          </View>
          <TouchableOpacity>
            <Text style={styles.applyText}>APPLY</Text>
          </TouchableOpacity>
        </View>

        {/* Price Summary */}
        <Text style={styles.sectionLabel}>PRICE SUMMARY</Text>
        <View style={styles.priceRow}>
          <Text style={styles.priceLabel}>Consultation Fee</Text>
          <Text style={styles.priceValue}>$150.00</Text>
        </View>
        <View style={styles.priceRow}>
          <Text style={styles.priceLabel}>Service Fee</Text>
          <Text style={styles.priceValue}>$10.00</Text>
        </View>
        <View style={styles.priceRow}>
          <Text style={[styles.priceLabel, { color: '#10B981' }]}>Coupon Discount</Text>
          <Text style={[styles.priceValue, { color: '#10B981' }]}>-$0.00</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total Amount</Text>
          <Text style={styles.totalPrice}>$160.00</Text>
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.payBtn} onPress={onPay}>
          <Text style={styles.payBtnText}>CONFIRM AND PAY</Text>
          <CreditCard color="#FFF" size={20} />
        </TouchableOpacity>
        <Text style={styles.termsText}>
          By clicking "Confirm and Pay", you agree to the Terms of Service and Cancellation Policy.
        </Text>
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
    paddingBottom: 160,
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
    marginTop: 20,
  },
  detailsCard: {
    backgroundColor: '#F8FAFC',
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  detailIconBg: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  detailLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: '#94A3B8',
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
  },
  detailSubValue: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 2,
    fontWeight: '500',
  },
  couponInputWrapper: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    height: 60,
    paddingLeft: 16,
    alignItems: 'center',
  },
  couponInput: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
    color: '#0F172A',
  },
  verifyBtn: {
    backgroundColor: '#0F172A',
    height: 48,
    paddingHorizontal: 24,
    borderRadius: 12,
    justifyContent: 'center',
    marginRight: 6,
  },
  verifyBtnText: {
    color: '#FFF',
    fontSize: 15,
    fontWeight: '700',
  },
  offerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderStyle: 'dashed',
  },
  offerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  offerIconBg: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#ECFDF5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  offerCode: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0F172A',
  },
  offerDesc: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '500',
    marginTop: 2,
  },
  applyText: {
    color: '#2563EB',
    fontSize: 13,
    fontWeight: '800',
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  priceLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#64748B',
  },
  priceValue: {
    fontSize: 15,
    fontWeight: '800',
    color: '#1E293B',
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 16,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
  },
  totalPrice: {
    fontSize: 22,
    fontWeight: '800',
    color: '#2563EB',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFF',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  payBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2563EB',
    height: 64,
    borderRadius: 16,
    gap: 12,
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  payBtnText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '800',
  },
  termsText: {
    fontSize: 10,
    color: '#94A3B8',
    textAlign: 'center',
    marginTop: 16,
    lineHeight: 14,
  },
});

export default ReviewBookingScreen;

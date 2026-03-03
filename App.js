import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { 
  Home,
  Calendar,
  MessageSquare,
  User,
} from 'lucide-react-native';

// Modular Components
import HomeScreen from './src/components/HomeScreen';
import DoctorLookupScreen from './src/components/DoctorLookupScreen';
import BookingScreen from './src/components/BookingScreen';
import ReviewBookingScreen from './src/components/ReviewBookingScreen';

// Constants
import { INITIAL_SPECIALITIES } from './src/constants/data';

const App = () => {
  const [currentScreen, setCurrentScreen] = useState('home'); 
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [bookingDetails, setBookingDetails] = useState(null);

  const [filterVisible, setFilterVisible] = useState(false);
  const [specialityVisible, setSpecialityVisible] = useState(false);
  const [specialities, setSpecialities] = useState(INITIAL_SPECIALITIES);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchSpecialities = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('http://localhost:8000/api/specialities', {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
      });
      
      if (!response.ok) {
        throw new Error('Failed to fetch specialities');
      }
      
      const data = await response.json();
      setSpecialities(data);
    } catch (err) {
      console.warn('API Error, using fallback data:', err.message);
      setError('Using cached data');
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchSpecialities();
  }, []);

  const handleBookDoctor = (doctor) => {
    setSelectedDoctor(doctor);
    setCurrentScreen('booking');
  };

  const handleConfirmBooking = (details) => {
    setBookingDetails(details);
    setCurrentScreen('review');
  };

  const renderScreen = () => {
    switch(currentScreen) {
      case 'home':
        return <HomeScreen onBookPress={() => setCurrentScreen('lookup')} />;
      case 'lookup':
        return (
          <DoctorLookupScreen 
            onBack={() => setCurrentScreen('home')}
            filterVisible={filterVisible}
            setFilterVisible={setFilterVisible}
            specialityVisible={specialityVisible}
            setSpecialityVisible={setSpecialityVisible}
            specialities={specialities}
            loading={loading}
            error={error}
            fetchSpecialities={fetchSpecialities}
            onBookDoctor={handleBookDoctor}
          />
        );
      case 'booking':
        return (
          <BookingScreen 
            doctor={selectedDoctor}
            onBack={() => setCurrentScreen('lookup')}
            onConfirm={handleConfirmBooking}
          />
        );
      case 'review':
        return (
          <ReviewBookingScreen 
            doctor={selectedDoctor}
            details={bookingDetails}
            onBack={() => setCurrentScreen('booking')}
            onPay={() => {
              alert('Booking Confirmed!');
              setCurrentScreen('home');
            }}
          />
        );
      default:
        return <HomeScreen onBookPress={() => setCurrentScreen('lookup')} />;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      <View style={{ flex: 1 }}>
        {renderScreen()}
      </View>

      {/* Bottom Navigation - Only show on Home and Lookup */}
      {(currentScreen === 'home' || currentScreen === 'lookup') && (
        <View style={styles.bottomNav}>
          <TouchableOpacity style={styles.navItem} onPress={() => setCurrentScreen('home')}>
            <Home color={currentScreen === 'home' ? "#10B981" : "#94A3B8"} size={24} />
            <Text style={[styles.navText, currentScreen === 'home' && { color: '#10B981' }]}>Home</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
            <Calendar color="#94A3B8" size={24} />
            <Text style={styles.navText}>Schedule</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
            <MessageSquare color="#94A3B8" size={24} />
            <Text style={styles.navText}>Messages</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
            <User color="#94A3B8" size={24} />
            <Text style={styles.navText}>Profile</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 85,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: 20,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  navItem: {
    alignItems: 'center',
  },
  navText: {
    fontSize: 10,
    color: '#94A3B8',
    marginTop: 4,
    fontWeight: '600',
  },
});

export default App;

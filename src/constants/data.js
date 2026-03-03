import { 
  Stethoscope, 
  UserRound, 
  Heart, 
  Thermometer, 
  Activity, 
  Dna,
  User,
} from 'lucide-react-native';

export const WELLNESS_TIPS = [
  { id: 1, title: '5-Minute morning stretches for better energy', tag: 'DAILY HABIT', image: require('../../assets/home_tip.png') },
  { id: 2, title: 'Top 10 superfoods for your immunity', tag: 'NUTRITION', image: require('../../assets/home_tip.png') },
];

export const INITIAL_SPECIALITIES = [
  { id: 1, name: 'General Practitioner', icon: 'Stethoscope', color: '#FFEBEF', iconColor: '#FF4D6D' },
  { id: 2, name: 'Gynecology', icon: 'UserRound', color: '#EBFDFF', iconColor: '#00D1FF' },
  { id: 3, name: 'Cardiology', icon: 'Heart', color: '#F0EFFF', iconColor: '#7C3AED' },
  { id: 4, name: 'Pediatrics', icon: 'Activity', color: '#FFF4EB', iconColor: '#F59E0B' },
  { id: 5, name: 'Neurology', icon: 'Activity', color: '#EBF5FF', iconColor: '#3B82F6' },
  { id: 6, name: 'Dermatology', icon: 'User', color: '#F5EBFF', iconColor: '#8B5CF6' },
  { id: 7, name: 'Orthopedics', icon: 'Stethoscope', color: '#EBFFF5', iconColor: '#10B981' },
  { id: 8, name: 'Oncology', icon: 'Heart', color: '#FFFBEB', iconColor: '#FBBF24' },
];

export const ICON_MAP = {
  Stethoscope,
  UserRound,
  Heart,
  Activity,
  User,
};

export const SYMPTOMS = [
  { id: 1, name: 'Fever', icon: Thermometer },
  { id: 2, name: 'Headache', icon: Activity },
  { id: 3, name: 'Pain', icon: Dna },
  { id: 4, name: 'Cough', icon: Activity },
];

export const DOCTORS = [
  {
    id: 1,
    name: 'Dr. Julian Thorne',
    speciality: 'Cardiologist',
    hospital: 'Heart C...',
    rating: 4.9,
    reviews: 120,
    distance: '1.2 km',
    image: require('../../assets/doctors/julian.png'),
  },
  {
    id: 2,
    name: 'Dr. Sarah Jenkins',
    speciality: 'Dermatologist',
    hospital: 'Skin ...',
    rating: 4.8,
    reviews: 95,
    distance: '2.4 km',
    image: require('../../assets/doctors/sarah.png'),
  },
  {
    id: 3,
    name: 'Dr. Marcus Chen',
    speciality: 'Pediatrician',
    hospital: 'Kids He...',
    rating: 5.0,
    reviews: 210,
    distance: '0.8 km',
    image: require('../../assets/doctors/marcus.png'),
  },
];

export const CLINICS = [
  { id: 1, name: 'Kondapur Clinic', location: 'Hyderabad, India', distance: '2.5 km', active: true },
  { id: 2, name: 'Gachibowli Center', location: 'Hyderabad, India', distance: '4.8 km', active: false },
  { id: 3, name: 'Jubilee Hills', location: 'Hyderabad, India', distance: '7.2 km', active: false },
];

export const DATES = [
  { day: 'MON', date: '12', month: 'Sep' },
  { day: 'TUE', date: '13', month: 'Sep', active: true },
  { day: 'WED', date: '14', month: 'Sep' },
  { day: 'THU', date: '15', month: 'Sep' },
  { day: 'FRI', date: '16', month: 'Sep' },
];

export const TIME_SLOTS = {
  morning: ['09:00 AM', '09:30 AM', '10:00 AM', '11:00 AM'],
  afternoon: ['01:00 PM', '02:30 PM', '03:00 PM', '04:00 PM'],
};

export const QUICK_TAGS = ['Weight Loss', 'PCOD', 'Diet Plan'];

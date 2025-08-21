import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Plus, Clock, User, DollarSign } from 'lucide-react-native';
import { Booking } from '@/types';
import BookingModal from '../components/BookingModal';

const mockBookings: Booking[] = [
  {
    id: '1',
    customerId: '1',
    customerName: 'Sarah Johnson',
    service: 'Hair Cut & Style',
    date: '2024-01-15',
    time: '10:00',
    duration: 60,
    price: 85,
    status: 'confirmed',
    createdAt: '2024-01-10T10:00:00Z',
  },
  {
    id: '2',
    customerId: '2',
    customerName: 'Emily Davis',
    service: 'Color Treatment',
    date: '2024-01-15',
    time: '14:30',
    duration: 120,
    price: 150,
    status: 'confirmed',
    createdAt: '2024-01-12T14:00:00Z',
  },
  {
    id: '3',
    customerId: '3',
    customerName: 'Michael Brown',
    service: 'Men\'s Haircut',
    date: '2024-01-16',
    time: '09:00',
    duration: 30,
    price: 45,
    status: 'confirmed',
    createdAt: '2024-01-13T09:00:00Z',
  },
];

export default function BookingsScreen() {
  const [bookings, setBookings] = useState<Booking[]>(mockBookings);
  const [refreshing, setRefreshing] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState('');
  const [selectedService, setSelectedService] = useState('');
  const [dateTime, setDateTime] = useState(new Date());

  // Date and time state
  const today = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  const initialDate = `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;
  const [selectedDate, setSelectedDate] = useState(initialDate);
  const [selectedTime, setSelectedTime] = useState('10:00');

  // Catalog of services available to add
  const servicesCatalog = [
    { id: 'cut', name: 'Hair Cut', price: 30, duration: 30 },
    { id: 'style', name: 'Style', price: 25, duration: 20 },
    { id: 'color', name: 'Color Treatment', price: 150, duration: 120 },
    { id: 'wash', name: 'Wash', price: 10, duration: 10 },
  ];
  // Selected services in the form
  const [selectedServices, setSelectedServices] = useState<{ id: string; name: string; price: number; duration: number }[]>([]);
  const [cumulativeCharge, setCumulativeCharge] = useState(0);
  const [cumulativeTime, setCumulativeTime] = useState(0);

  const onRefresh = async () => {
    setRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  const recomputeTotals = (items: { id: string; name: string; price: number; duration: number }[]) => {
    const totalPrice = items.reduce((sum, s) => sum + s.price, 0);
    const totalMinutes = items.reduce((sum, s) => sum + s.duration, 0);
    setCumulativeCharge(totalPrice);
    setCumulativeTime(totalMinutes);
  };

  const handleAddService = () => {
    // Prevent add when no service selected
    if (!selectedService) return;
    // Check duplicate
    if (selectedServices.some(s => s.id === selectedService)) return;
    const svc = servicesCatalog.find(s => s.id === selectedService);
    if (!svc) return;
    const next = [...selectedServices, svc];
    setSelectedServices(next);
    recomputeTotals(next);
  };

  const handleRemoveService = (serviceId: string) => {
    const next = selectedServices.filter(s => s.id !== serviceId);
    setSelectedServices(next);
    recomputeTotals(next);
  };

  const handleProceed = () => {
    // Logic to save the booking
    setModalVisible(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return '#10B981';
      case 'completed':
        return '#6B7280';
      case 'cancelled':
        return '#EF4444';
      default:
        return '#6B7280';
    }
  };

  const todaysBookings = bookings.filter(
    booking => booking.date === '2024-01-15'
  );

  const upcomingBookings = bookings.filter(
    booking => booking.date > '2024-01-15'
  );

  const renderBookingCard = (booking: Booking) => (
    <View key={booking.id} style={styles.bookingCard}>
      <View style={styles.bookingHeader}>
        <View style={styles.bookingInfo}>
          <Text style={styles.customerName}>{booking.customerName}</Text>
          <Text style={styles.serviceName}>{booking.service}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: `${getStatusColor(booking.status)}20` }]}>
          <Text style={[styles.statusText, { color: getStatusColor(booking.status) }]}>
            {booking.status}
          </Text>
        </View>
      </View>

      <View style={styles.bookingDetails}>
        <View style={styles.detailItem}>
          <Clock size={16} color="#6B7280" />
          <Text style={styles.detailText}>{booking.time}</Text>
        </View>
        <View style={styles.detailItem}>
          <User size={16} color="#6B7280" />
          <Text style={styles.detailText}>{booking.duration} min</Text>
        </View>
        <View style={styles.detailItem}>
          <DollarSign size={16} color="#6B7280" />
          <Text style={styles.detailText}>${booking.price}</Text>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Bookings</Text>
        <TouchableOpacity style={styles.addButton} onPress={() => setModalVisible(true)}>
          <Plus size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.content}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Today's Appointments</Text>
          {todaysBookings.length > 0 ? (
            todaysBookings.map(renderBookingCard)
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>No appointments for today</Text>
            </View>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Upcoming</Text>
          {upcomingBookings.length > 0 ? (
            upcomingBookings.map(renderBookingCard)
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>No upcoming appointments</Text>
            </View>
          )}
        </View>
      </ScrollView>
      <BookingModal
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}
        selectedCustomer={selectedCustomer}
        setSelectedCustomer={setSelectedCustomer}
        selectedService={selectedService}
        setSelectedService={setSelectedService}
        selectedDate={selectedDate}
        setSelectedDate={setSelectedDate}
        selectedTime={selectedTime}
        setSelectedTime={setSelectedTime}
        handleAddService={handleAddService}
        handleProceed={handleProceed}
        cumulativeCharge={cumulativeCharge}
        cumulativeTime={cumulativeTime}
        selectedServices={selectedServices}
        onRemoveService={handleRemoveService}
        servicesCatalog={servicesCatalog}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  title: {
    fontSize: 24,
    fontFamily: 'Inter-Bold',
    color: '#1F2937',
  },
  addButton: {
    width: 40,
    height: 40,
    backgroundColor: '#8B5CF6',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    padding: 24,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: '#1F2937',
    marginBottom: 16,
  },
  bookingCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  bookingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  bookingInfo: {
    flex: 1,
  },
  customerName: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: '#1F2937',
    marginBottom: 4,
  },
  serviceName: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 12,
    fontFamily: 'Inter-Medium',
    textTransform: 'capitalize',
  },
  bookingDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
    marginLeft: 4,
  },
  emptyState: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 32,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
  },
});
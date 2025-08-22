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
import BookingModal from '@/components/bookingModal';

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
    <View
      key={booking.id}
      className="bg-white rounded-xl p-4 mb-3 shadow-sm"
      style={{
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 3,
      }}
    >
      <View className="flex-row justify-between items-start mb-3">
        <View className="flex-1">
          <Text className="text-base font-semibold text-gray-900 mb-1">{booking.customerName}</Text>
          <Text className="text-sm text-gray-500">{booking.service}</Text>
        </View>
        <View
          className="px-2 py-1 rounded-lg"
          style={{ backgroundColor: `${getStatusColor(booking.status)}20` }}
        >
          <Text
            className="text-xs font-medium capitalize"
            style={{ color: getStatusColor(booking.status) }}
          >
            {booking.status}
          </Text>
        </View>
      </View>

      <View className="flex-row justify-between">
        <View className="flex-row items-center">
          <Clock size={16} color="#6B7280" />
          <Text className="text-sm text-gray-500 ml-1">{booking.time}</Text>
        </View>
        <View className="flex-row items-center">
          <User size={16} color="#6B7280" />
          <Text className="text-sm text-gray-500 ml-1">{booking.duration} min</Text>
        </View>
        <View className="flex-row items-center">
          <DollarSign size={16} color="#6B7280" />
          <Text className="text-sm text-gray-500 ml-1">${booking.price}</Text>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="flex-row justify-between items-center px-4 py-3 bg-white border-b border-gray-200">
        <Text className="text-xl font-bold text-gray-900">Bookings</Text>
        <TouchableOpacity className="bg-purple-600 rounded-full p-2" onPress={() => setModalVisible(true)}>
          <Plus size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <ScrollView
        className="flex-1 p-5"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <View className="mb-6">
          <Text className="text-lg font-semibold text-gray-900 mb-4">Today's Appointments</Text>
          {todaysBookings.length > 0 ? (
            todaysBookings.map(renderBookingCard)
          ) : (
            <View className="bg-white rounded-lg p-4">
              <Text className="text-gray-500">No appointments for today</Text>
            </View>
          )}
        </View>

        <View className="mb-6">
          <Text className="text-lg font-semibold text-gray-900 mb-4">Upcoming</Text>
          {upcomingBookings.length > 0 ? (
            upcomingBookings.map(renderBookingCard)
          ) : (
            <View className="bg-white rounded-lg p-4">
              <Text className="text-gray-500">No upcoming appointments</Text>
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

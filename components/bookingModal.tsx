import React from 'react'
import {
  View,
  Text,
  Modal,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from 'react-native'
import { Picker } from '@react-native-picker/picker'
import { Plus, X, Calendar, Clock } from 'lucide-react-native'
import { Calendar as CalendarComponent } from 'react-native-calendars'

export default function BookingModal({
  modalVisible,
  setModalVisible,
  selectedCustomer,
  setSelectedCustomer,
  selectedService,
  setSelectedService,
  selectedDate,
  setSelectedDate,
  selectedTime,
  setSelectedTime,
  handleAddService,
  handleProceed,
  cumulativeCharge,
  cumulativeTime,
  selectedServices,
  onRemoveService,
  servicesCatalog,
}: {
  modalVisible: boolean
  setModalVisible: (visible: boolean) => void
  selectedCustomer: string
  setSelectedCustomer: (customer: string) => void
  selectedService: string
  setSelectedService: (service: string) => void
  selectedDate: string
  setSelectedDate: (date: string) => void
  selectedTime: string
  setSelectedTime: (time: string) => void
  handleAddService: () => void
  handleProceed: () => void
  cumulativeCharge: number
  cumulativeTime: number
  selectedServices: { id: string; name: string; price: number; duration: number }[]
  onRemoveService: (serviceId: string) => void
  servicesCatalog: { id: string; name: string; price: number; duration: number }[]
}) {
  return (
    <Modal visible={modalVisible} animationType="slide" onRequestClose={() => setModalVisible(false)}>
      <View className="flex-1 bg-white">
        <View className="flex-row justify-between items-center px-6 py-4 bg-white border-b border-gray-200">
          <Text className="text-lg text-gray-800 font-semibold">New Booking</Text>
          <TouchableOpacity
            className="w-9 h-9 rounded-full bg-gray-100 items-center justify-center"
            onPress={() => setModalVisible(false)}
          >
            <X size={20} color="#1F2937" />
          </TouchableOpacity>
        </View>

        <ScrollView className="px-6 py-6" contentContainerStyle={{ gap: 16 }} showsVerticalScrollIndicator={false}>
          <View className="gap-2">
            <Text className="text-sm text-gray-800 font-medium">Customer</Text>
            <View className="border border-gray-200 rounded-xl overflow-hidden bg-white">
              <Picker
                selectedValue={selectedCustomer}
                onValueChange={(itemValue: string) => setSelectedCustomer(itemValue)}
              >
                {/* Replace with real customer options */}
                <Picker.Item
                  label="Select Customer"
                  value="1"
                  style={{ color: '#1F2937', fontSize: 16, fontFamily: 'Inter-Regular' }}
                />
                <Picker.Item
                  label="Customer 1"
                  value="2"
                  style={{ color: '#1F2937', fontSize: 16, fontFamily: 'Inter-Regular' }}
                />
                <Picker.Item
                  label="Customer 2"
                  value="3"
                  style={{ color: '#1F2937', fontSize: 16, fontFamily: 'Inter-Regular' }}
                />
              </Picker>
            </View>

            {selectedCustomer === 'other' && (
              <TextInput
                placeholder="Enter customer name"
                onChangeText={(text) => setSelectedCustomer(text)}
                className="border border-gray-200 rounded-xl p-3 text-gray-900"
                placeholderTextColor="#9CA3AF"
              />
            )}
          </View>

          <View className="gap-2">
            <Text className="text-sm text-gray-800 font-medium">Date</Text>
            <View className="border border-gray-200 rounded-xl overflow-hidden bg-white">
              <CalendarComponent
                onDayPress={(day) => setSelectedDate(day.dateString)}
                markedDates={{
                  [selectedDate]: {
                    selected: true,
                    selectedColor: '#8B5CF6',
                  }
                }}
                theme={{
                  selectedDayBackgroundColor: '#8B5CF6',
                  selectedDayTextColor: '#FFFFFF',
                  todayTextColor: '#8B5CF6',
                  dayTextColor: '#1F2937',
                  textDisabledColor: '#9CA3AF',
                  arrowColor: '#8B5CF6',
                  monthTextColor: '#1F2937',
                  indicatorColor: '#8B5CF6',
                  textDayFontFamily: 'Inter-Regular',
                  textMonthFontFamily: 'Inter-SemiBold',
                  textDayHeaderFontFamily: 'Inter-Medium',
                }}
              />
            </View>
          </View>

          <View className="gap-2">
            <Text className="text-sm text-gray-800 font-medium">Time</Text>
            <View className="flex-row items-center border border-gray-200 rounded-xl px-3 bg-white">
              <Clock size={16} color="#6B7280" />
              <TextInput
                placeholder="e.g. 14:30"
                value={selectedTime}
                onChangeText={setSelectedTime}
                className="flex-1 py-3 px-2 text-gray-900"
                placeholderTextColor="#9CA3AF"
                keyboardType="numbers-and-punctuation"
              />
            </View>
          </View>

          <View className="gap-2">
            <Text className="text-sm text-gray-800 font-medium">Service</Text>
            <View className="border border-gray-200 rounded-xl overflow-hidden bg-white">
              <Picker
                selectedValue={selectedService}
                onValueChange={(itemValue: string) => setSelectedService(itemValue)}
              >
                {servicesCatalog.map(s => (
                  <Picker.Item
                    key={s.id}
                    label={`${s.name} — $${s.price} · ${s.duration} min`}
                    value={s.id}
                  />
                ))}
              </Picker>
            </View>

            <TouchableOpacity
              className="mt-2 bg-purple-500 rounded-xl py-2.5 px-3 flex-row items-center gap-2 self-start"
              onPress={handleAddService}
            >
              <Plus size={18} color="#FFFFFF" />
              <Text className="text-white text-sm font-medium">Add service</Text>
            </TouchableOpacity>

            {selectedServices.length > 0 && (
              <View className="mt-2 gap-2">
                {selectedServices.map(svc => (
                  <View key={svc.id} className="flex-row justify-between items-center bg-white border border-gray-200 rounded-xl py-2.5 px-3">
                    <Text className="text-gray-800 text-sm">
                      {svc.name} — ${svc.price} · {svc.duration} min
                    </Text>
                    <TouchableOpacity
                      className="py-1.5 px-2.5 rounded-lg bg-gray-100"
                      onPress={() => onRemoveService(svc.id)}
                    >
                      <Text className="text-red-500 text-xs">Remove</Text>
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            )}
          </View>

          <View className="bg-white rounded-xl p-4 border border-gray-200">
            <Text className="text-sm text-gray-500 mb-2">Cumulative</Text>
            <View className="flex-row justify-between">
              <Text className="text-base text-gray-800 font-semibold">${cumulativeCharge}</Text>
              <Text className="text-base text-gray-800 font-semibold">{cumulativeTime} min</Text>
            </View>
          </View>

          <View className="flex-row gap-3 justify-between mb-10">
            <TouchableOpacity
              className="flex-1 border border-gray-200 rounded-xl py-3 items-center bg-white"
              onPress={() => setModalVisible(false)}
            >
              <Text className="text-gray-800 text-sm">Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              className="flex-1 rounded-xl py-3 items-center bg-purple-500"
              onPress={handleProceed}
            >
              <Text className="text-white text-sm">Proceed</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </Modal>
  )
}
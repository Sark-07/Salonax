import React from 'react'
import {
  View,
  Text,
  Modal,
  TextInput,
  StyleSheet,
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
      <View style={styles.modalContainer}>
        <View style={styles.modalHeader}>
          <Text style={styles.modalTitle}>New Booking</Text>
          <TouchableOpacity style={styles.closeButton} onPress={() => setModalVisible(false)}>
            <X size={20} color="#1F2937" />
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Customer</Text>
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={selectedCustomer}
                onValueChange={(itemValue: string) => setSelectedCustomer(itemValue)}
              >
                {/* Replace with real customer options */}
                <Picker.Item label="Customer 1" value="1" />
                <Picker.Item label="Customer 2" value="2" />
                <Picker.Item label="Other" value="other" />
              </Picker>
            </View>

            {selectedCustomer === 'other' && (
              <TextInput
                placeholder="Enter customer name"
                onChangeText={(text) => setSelectedCustomer(text)}
                style={styles.input}
                placeholderTextColor="#9CA3AF"
              />
            )}
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Date</Text>
            <View style={styles.calendarContainer}>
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

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Time</Text>
            <View style={styles.timeInputContainer}>
              <Clock size={16} color="#6B7280" />
              <TextInput
                placeholder="e.g. 14:30"
                value={selectedTime}
                onChangeText={setSelectedTime}
                style={styles.timeInput}
                placeholderTextColor="#9CA3AF"
                keyboardType="numbers-and-punctuation"
              />
            </View>
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Service</Text>
            <View style={styles.pickerContainer}>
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

            <TouchableOpacity style={styles.addServiceButton} onPress={handleAddService}>
              <Plus size={18} color="#FFFFFF" />
              <Text style={styles.addServiceText}>Add service</Text>
            </TouchableOpacity>
            {selectedServices.length > 0 && (
              <View style={styles.selectedList}>
                {selectedServices.map(svc => (
                  <View key={svc.id} style={styles.selectedItemRow}>
                    <Text style={styles.selectedItemText}>
                      {svc.name} — ${svc.price} · {svc.duration} min
                    </Text>
                    <TouchableOpacity style={styles.trashButton} onPress={() => onRemoveService(svc.id)}>
                      <Text style={styles.trashText}>Remove</Text>
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            )}
          </View>

          <View style={styles.totalsCard}>
            <Text style={styles.totalLabel}>Cumulative</Text>
            <View style={styles.totalsRow}>
              <Text style={styles.totalValue}>${cumulativeCharge}</Text>
              <Text style={styles.totalValue}>{cumulativeTime} min</Text>
            </View>
          </View>

          <View style={styles.actions}>
            <TouchableOpacity style={styles.secondaryButton} onPress={() => setModalVisible(false)}>
              <Text style={styles.secondaryText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.primaryButton} onPress={handleProceed}>
              <Text style={styles.primaryText}>Proceed</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  modalTitle: {
    fontSize: 18,
    color: '#1F2937',
    fontFamily: 'Inter-SemiBold',
  },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    padding: 24,
    gap: 16,
  },
  fieldGroup: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    color: '#1F2937',
    fontFamily: 'Inter-Medium',
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
  },
  input: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 12,
    color: '#111827',
  },
  addServiceButton: {
    marginTop: 8,
    backgroundColor: '#8B5CF6',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    alignSelf: 'flex-start',
  },
  addServiceText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontFamily: 'Inter-Medium',
  },
  totalsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  selectedList: {
    marginTop: 8,
    gap: 8,
  },
  selectedItemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  selectedItemText: {
    color: '#1F2937',
    fontSize: 14,
  },
  trashButton: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
    backgroundColor: '#F3F4F6',
  },
  trashText: {
    color: '#EF4444',
    fontSize: 12,
  },
  calendarContainer: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
  },
  timeInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    paddingHorizontal: 12,
    backgroundColor: '#FFFFFF',
  },
  timeInput: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 8,
    color: '#111827',
  },
  totalLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 8,
  },
  totalsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  totalValue: {
    fontSize: 16,
    color: '#1F2937',
    fontFamily: 'Inter-SemiBold',
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'space-between',
    marginTop: 8,
  },
  secondaryButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  secondaryText: {
    color: '#1F2937',
    fontSize: 14,
  },
  primaryButton: {
    flex: 1,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    backgroundColor: '#8B5CF6',
  },
  primaryText: {
    color: '#FFFFFF',
    fontSize: 14,
  },
})
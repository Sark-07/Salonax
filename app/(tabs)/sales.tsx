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
import { Plus, TrendingUp, DollarSign, CreditCard, Calendar } from 'lucide-react-native';
import { Sale } from '@/types';

const mockSales: Sale[] = [
  {
    id: '1',
    customerId: '1',
    customerName: 'Sarah Johnson',
    items: [
      { id: '1', name: 'Hair Cut & Style', price: 85, quantity: 1, type: 'service' },
      { id: '2', name: 'Professional Shampoo', price: 24.99, quantity: 1, type: 'product' },
    ],
    subtotal: 109.99,
    tax: 8.80,
    total: 118.79,
    paymentMethod: 'Credit Card',
    date: '2024-01-15',
    createdAt: '2024-01-15T10:30:00Z',
  },
  {
    id: '2',
    customerId: '2',
    customerName: 'Emily Davis',
    items: [
      { id: '3', name: 'Color Treatment', price: 150, quantity: 1, type: 'service' },
    ],
    subtotal: 150,
    tax: 12.00,
    total: 162.00,
    paymentMethod: 'Cash',
    date: '2024-01-15',
    createdAt: '2024-01-15T14:45:00Z',
  },
  {
    id: '3',
    customerId: '3',
    customerName: 'Michael Brown',
    items: [
      { id: '4', name: 'Men\'s Haircut', price: 45, quantity: 1, type: 'service' },
      { id: '5', name: 'Styling Gel', price: 12.75, quantity: 1, type: 'product' },
    ],
    subtotal: 57.75,
    tax: 4.62,
    total: 62.37,
    paymentMethod: 'Credit Card',
    date: '2024-01-14',
    createdAt: '2024-01-14T11:15:00Z',
  },
];

export default function SalesScreen() {
  const [sales, setSales] = useState<Sale[]>(mockSales);
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  // Calculate totals
  const todaySales = sales.filter(sale => sale.date === '2024-01-15');
  const totalRevenue = sales.reduce((sum, sale) => sum + sale.total, 0);
  const todayRevenue = todaySales.reduce((sum, sale) => sum + sale.total, 0);
  const averageTransaction = totalRevenue / sales.length;

  const getPaymentIcon = (method: string) => {
    switch (method.toLowerCase()) {
      case 'credit card':
        return CreditCard;
      case 'cash':
        return DollarSign;
      default:
        return DollarSign;
    }
  };

  const renderSaleCard = (sale: Sale) => {
    const PaymentIcon = getPaymentIcon(sale.paymentMethod);
    
    return (
      <TouchableOpacity key={sale.id} style={styles.saleCard}>
        <View style={styles.saleHeader}>
          <View style={styles.saleInfo}>
            <Text style={styles.customerName}>{sale.customerName}</Text>
            <Text style={styles.saleDate}>
              {new Date(sale.date).toLocaleDateString()} • {new Date(sale.createdAt).toLocaleTimeString()}
            </Text>
          </View>
          <View style={styles.paymentInfo}>
            <Text style={styles.saleTotal}>${sale.total.toFixed(2)}</Text>
            <View style={styles.paymentMethod}>
              <PaymentIcon size={16} color="#6B7280" />
              <Text style={styles.paymentText}>{sale.paymentMethod}</Text>
            </View>
          </View>
        </View>

        <View style={styles.itemsList}>
          {sale.items.map((item, index) => (
            <View key={item.id} style={styles.saleItem}>
              <View style={styles.itemInfo}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemType}>
                  {item.type === 'service' ? 'Service' : 'Product'} • Qty: {item.quantity}
                </Text>
              </View>
              <Text style={styles.itemPrice}>${(item.price * item.quantity).toFixed(2)}</Text>
            </View>
          ))}
        </View>

        <View style={styles.saleFooter}>
          <View style={styles.footerRow}>
            <Text style={styles.footerLabel}>Subtotal:</Text>
            <Text style={styles.footerValue}>${sale.subtotal.toFixed(2)}</Text>
          </View>
          <View style={styles.footerRow}>
            <Text style={styles.footerLabel}>Tax:</Text>
            <Text style={styles.footerValue}>${sale.tax.toFixed(2)}</Text>
          </View>
          <View style={[styles.footerRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>Total:</Text>
            <Text style={styles.totalValue}>${sale.total.toFixed(2)}</Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Sales</Text>
        <TouchableOpacity style={styles.addButton}>
          <Plus size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.content}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <View style={styles.statIcon}>
              <DollarSign size={24} color="#10B981" />
            </View>
            <Text style={styles.statValue}>${totalRevenue.toFixed(2)}</Text>
            <Text style={styles.statLabel}>Total Revenue</Text>
          </View>

          <View style={styles.statCard}>
            <View style={styles.statIcon}>
              <Calendar size={24} color="#3B82F6" />
            </View>
            <Text style={styles.statValue}>${todayRevenue.toFixed(2)}</Text>
            <Text style={styles.statLabel}>Today's Sales</Text>
          </View>

          <View style={styles.statCard}>
            <View style={styles.statIcon}>
              <TrendingUp size={24} color="#8B5CF6" />
            </View>
            <Text style={styles.statValue}>${averageTransaction.toFixed(2)}</Text>
            <Text style={styles.statLabel}>Avg Transaction</Text>
          </View>
        </View>

        <View style={styles.salesSection}>
          <Text style={styles.sectionTitle}>Recent Sales</Text>
          {sales.length > 0 ? (
            sales.map(renderSaleCard)
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>No sales recorded yet</Text>
              <Text style={styles.emptySubtext}>Record your first sale to get started</Text>
            </View>
          )}
        </View>
      </ScrollView>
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
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 32,
  },
  statCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  statIcon: {
    marginBottom: 8,
  },
  statValue: {
    fontSize: 20,
    fontFamily: 'Inter-Bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
    textAlign: 'center',
  },
  salesSection: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: '#1F2937',
    marginBottom: 16,
  },
  saleCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  saleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  saleInfo: {
    flex: 1,
  },
  customerName: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: '#1F2937',
    marginBottom: 4,
  },
  saleDate: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
  },
  paymentInfo: {
    alignItems: 'flex-end',
  },
  saleTotal: {
    fontSize: 18,
    fontFamily: 'Inter-Bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  paymentMethod: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  paymentText: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
    marginLeft: 4,
  },
  itemsList: {
    marginBottom: 16,
  },
  saleItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: '#1F2937',
    marginBottom: 2,
  },
  itemType: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
  },
  itemPrice: {
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
    color: '#1F2937',
  },
  saleFooter: {
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  footerLabel: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
  },
  footerValue: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#1F2937',
  },
  totalRow: {
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    marginTop: 8,
  },
  totalLabel: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: '#1F2937',
  },
  totalValue: {
    fontSize: 16,
    fontFamily: 'Inter-Bold',
    color: '#1F2937',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 64,
  },
  emptyText: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: '#6B7280',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#9CA3AF',
    textAlign: 'center',
  },
});
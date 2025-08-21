import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Plus, Search, TriangleAlert as AlertTriangle, Package } from 'lucide-react-native';
import { InventoryItem } from '@/types';

const mockInventory: InventoryItem[] = [
  {
    id: '1',
    name: 'Professional Shampoo',
    category: 'Hair Care',
    quantity: 15,
    minStock: 5,
    price: 24.99,
    supplier: 'Beauty Supply Co.',
    lastRestocked: '2024-01-08',
    createdAt: '2023-12-01T10:00:00Z',
  },
  {
    id: '2',
    name: 'Hair Dye - Blonde',
    category: 'Coloring',
    quantity: 3,
    minStock: 10,
    price: 18.50,
    supplier: 'Color Master Inc.',
    lastRestocked: '2024-01-05',
    createdAt: '2023-11-15T14:30:00Z',
  },
  {
    id: '3',
    name: 'Styling Gel',
    category: 'Styling',
    quantity: 22,
    minStock: 8,
    price: 12.75,
    supplier: 'Style Pro Ltd.',
    lastRestocked: '2024-01-10',
    createdAt: '2023-10-20T09:15:00Z',
  },
  {
    id: '4',
    name: 'Hair Conditioner',
    category: 'Hair Care',
    quantity: 8,
    minStock: 12,
    price: 28.00,
    supplier: 'Beauty Supply Co.',
    lastRestocked: '2024-01-01',
    createdAt: '2023-12-05T11:45:00Z',
  },
];

export default function InventoryScreen() {
  const [inventory, setInventory] = useState<InventoryItem[]>(mockInventory);
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  const filteredInventory = inventory.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (item.supplier && item.supplier.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const lowStockItems = inventory.filter(item => item.quantity <= item.minStock);

  const getStockStatus = (item: InventoryItem) => {
    if (item.quantity <= item.minStock) {
      return { color: '#EF4444', text: 'Low Stock', icon: AlertTriangle };
    }
    return { color: '#10B981', text: 'In Stock', icon: Package };
  };

  const renderInventoryCard = (item: InventoryItem) => {
    const status = getStockStatus(item);
    const StatusIcon = status.icon;

    return (
      <TouchableOpacity key={item.id} style={styles.inventoryCard}>
        <View style={styles.cardHeader}>
          <View style={styles.itemInfo}>
            <Text style={styles.itemName}>{item.name}</Text>
            <Text style={styles.itemCategory}>{item.category}</Text>
          </View>
          <View style={[styles.statusBadge, { backgroundColor: `${status.color}20` }]}>
            <StatusIcon size={16} color={status.color} />
            <Text style={[styles.statusText, { color: status.color }]}>
              {status.text}
            </Text>
          </View>
        </View>

        <View style={styles.quantityContainer}>
          <View style={styles.quantityInfo}>
            <Text style={styles.quantityLabel}>Current Stock</Text>
            <Text style={styles.quantityValue}>{item.quantity} units</Text>
          </View>
          <View style={styles.quantityInfo}>
            <Text style={styles.quantityLabel}>Min Stock</Text>
            <Text style={styles.quantityValue}>{item.minStock} units</Text>
          </View>
          <View style={styles.quantityInfo}>
            <Text style={styles.quantityLabel}>Price</Text>
            <Text style={styles.quantityValue}>${item.price}</Text>
          </View>
        </View>

        {item.supplier && (
          <View style={styles.supplierInfo}>
            <Text style={styles.supplierLabel}>Supplier:</Text>
            <Text style={styles.supplierName}>{item.supplier}</Text>
          </View>
        )}

        {item.lastRestocked && (
          <View style={styles.restockInfo}>
            <Text style={styles.restockText}>
              Last restocked: {new Date(item.lastRestocked).toLocaleDateString()}
            </Text>
          </View>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Inventory</Text>
        <TouchableOpacity style={styles.addButton}>
          <Plus size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Search size={20} color="#6B7280" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search inventory..."
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      {lowStockItems.length > 0 && (
        <View style={styles.alertContainer}>
          <View style={styles.alertHeader}>
            <AlertTriangle size={20} color="#EF4444" />
            <Text style={styles.alertTitle}>Low Stock Alert</Text>
          </View>
          <Text style={styles.alertText}>
            {lowStockItems.length} item{lowStockItems.length > 1 ? 's' : ''} running low on stock
          </Text>
        </View>
      )}

      <ScrollView
        style={styles.content}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {filteredInventory.length > 0 ? (
          filteredInventory.map(renderInventoryCard)
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>
              {searchQuery ? 'No items found' : 'No inventory items yet'}
            </Text>
            <Text style={styles.emptySubtext}>
              {searchQuery ? 'Try a different search term' : 'Add your first inventory item to get started'}
            </Text>
          </View>
        )}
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
  searchContainer: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 44,
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#1F2937',
  },
  alertContainer: {
    marginHorizontal: 24,
    marginTop: 16,
    backgroundColor: '#FEE2E2',
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#EF4444',
  },
  alertHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  alertTitle: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: '#DC2626',
    marginLeft: 8,
  },
  alertText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#DC2626',
  },
  content: {
    flex: 1,
    padding: 24,
  },
  inventoryCard: {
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
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: '#1F2937',
    marginBottom: 4,
  },
  itemCategory: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 12,
    fontFamily: 'Inter-Medium',
    marginLeft: 4,
  },
  quantityContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  quantityInfo: {
    alignItems: 'center',
  },
  quantityLabel: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
    marginBottom: 4,
  },
  quantityValue: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: '#1F2937',
  },
  supplierInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  supplierLabel: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
    marginRight: 8,
  },
  supplierName: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: '#1F2937',
  },
  restockInfo: {
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  restockText: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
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
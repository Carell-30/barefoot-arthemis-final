import { auth } from '@/firebase';
import { getAllOrders } from '@/services/orderService';
import { getProducts } from '@/services/productService';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  RefreshControl,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function AdminAnalyticsScreen() {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [stats, setStats] = useState({
    totalRevenue: 0,
    totalOrders: 0,
    pendingOrders: 0,
    completedOrders: 0,
    totalProducts: 0,
    lowStockProducts: 0,
    todayOrders: 0,
    todayRevenue: 0,
  });
  const [topProducts, setTopProducts] = useState<any[]>([]);

  const loadAnalytics = async () => {
    try {
      const [orders, products] = await Promise.all([
        getAllOrders(),
        getProducts(),
      ]);

      const today = new Date();
      today.setHours(0, 0, 0, 0);

      // Calculate statistics
      let totalRevenue = 0;
      let todayRevenue = 0;
      let todayOrders = 0;
      let pendingCount = 0;
      let completedCount = 0;

      const productSales: { [key: string]: { name: string; count: number; revenue: number; emoji: string } } = {};

      orders.forEach((order: any) => {
        totalRevenue += order.total;
        
        if (order.status === 'pending') pendingCount++;
        if (order.status === 'delivered') completedCount++;

        const orderDate = new Date(order.createdAt);
        if (orderDate >= today) {
          todayOrders++;
          todayRevenue += order.total;
        }

        // Track product sales
        order.items?.forEach((item: any) => {
          if (!productSales[item.id]) {
            productSales[item.id] = {
              name: item.name,
              count: 0,
              revenue: 0,
              emoji: item.emoji || '🐾',
            };
          }
          productSales[item.id].count += item.quantity;
          productSales[item.id].revenue += item.price * item.quantity;
        });
      });

      // Get top 5 products
      const topProductsList = Object.entries(productSales)
        .map(([id, data]) => ({ id, ...data }))
        .sort((a, b) => b.revenue - a.revenue)
        .slice(0, 5);

      // Count low stock products
      const lowStockCount = products.filter((p: any) => p.stock && p.stock <= 5).length;

      setStats({
        totalRevenue,
        totalOrders: orders.length,
        pendingOrders: pendingCount,
        completedOrders: completedCount,
        totalProducts: products.length,
        lowStockProducts: lowStockCount,
        todayOrders,
        todayRevenue,
      });

      setTopProducts(topProductsList);
    } catch (error) {
      console.error('Error loading analytics:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadAnalytics();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    loadAnalytics();
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Analytics Dashboard</Text>
          <View style={{ width: 40 }} />
        </View>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#FF8C42" />
          <Text style={styles.loadingText}>Loading analytics...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Analytics Dashboard</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#FF8C42']} />
        }
      >
        {/* Today's Stats */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Today's Performance</Text>
          <View style={styles.statsRow}>
            <View style={[styles.statCard, { backgroundColor: '#4CAF50' }]}>
              <Text style={styles.statValue}>{stats.todayOrders}</Text>
              <Text style={styles.statLabel}>Orders Today</Text>
            </View>
            <View style={[styles.statCard, { backgroundColor: '#2196F3' }]}>
              <Text style={styles.statValue}>₱{stats.todayRevenue.toFixed(0)}</Text>
              <Text style={styles.statLabel}>Revenue Today</Text>
            </View>
          </View>
        </View>

        {/* Overall Stats */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Overall Statistics</Text>
          <View style={styles.statsGrid}>
            <View style={styles.gridCard}>
              <Text style={styles.gridIcon}>💰</Text>
              <Text style={styles.gridValue}>₱{stats.totalRevenue.toFixed(2)}</Text>
              <Text style={styles.gridLabel}>Total Revenue</Text>
            </View>
            <View style={styles.gridCard}>
              <Text style={styles.gridIcon}>📦</Text>
              <Text style={styles.gridValue}>{stats.totalOrders}</Text>
              <Text style={styles.gridLabel}>Total Orders</Text>
            </View>
            <View style={styles.gridCard}>
              <Text style={styles.gridIcon}>⏳</Text>
              <Text style={styles.gridValue}>{stats.pendingOrders}</Text>
              <Text style={styles.gridLabel}>Pending</Text>
            </View>
            <View style={styles.gridCard}>
              <Text style={styles.gridIcon}>✅</Text>
              <Text style={styles.gridValue}>{stats.completedOrders}</Text>
              <Text style={styles.gridLabel}>Completed</Text>
            </View>
          </View>
        </View>

        {/* Inventory Stats */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Inventory</Text>
          <View style={styles.statsRow}>
            <View style={[styles.statCard, { backgroundColor: '#9C27B0' }]}>
              <Text style={styles.statValue}>{stats.totalProducts}</Text>
              <Text style={styles.statLabel}>Total Products</Text>
            </View>
            <View style={[styles.statCard, { backgroundColor: stats.lowStockProducts > 0 ? '#FF6B6B' : '#757575' }]}>
              <Text style={styles.statValue}>{stats.lowStockProducts}</Text>
              <Text style={styles.statLabel}>Low Stock</Text>
            </View>
          </View>
        </View>

        {/* Top Products */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Top Selling Products</Text>
          <View style={styles.topProductsCard}>
            {topProducts.length > 0 ? (
              topProducts.map((product, index) => (
                <View key={product.id}>
                  <View style={styles.productRow}>
                    <View style={styles.productRank}>
                      <Text style={styles.rankText}>#{index + 1}</Text>
                    </View>
                    <Text style={styles.productEmoji}>{product.emoji}</Text>
                    <View style={styles.productDetails}>
                      <Text style={styles.productName}>{product.name}</Text>
                      <Text style={styles.productStats}>
                        {product.count} sold • ₱{product.revenue.toFixed(2)}
                      </Text>
                    </View>
                  </View>
                  {index < topProducts.length - 1 && <View style={styles.divider} />}
                </View>
              ))
            ) : (
              <Text style={styles.emptyText}>No sales data yet</Text>
            )}
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => router.push('/admin')}
          >
            <Text style={styles.actionIcon}>📊</Text>
            <Text style={styles.actionText}>View All Orders</Text>
            <Text style={styles.actionArrow}>›</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => router.push('/admin')}
          >
            <Text style={styles.actionIcon}>📦</Text>
            <Text style={styles.actionText}>Manage Products</Text>
            <Text style={styles.actionArrow}>›</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 30 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  backIcon: {
    fontSize: 24,
    color: '#333',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#666',
  },
  content: {
    flex: 1,
  },
  section: {
    marginTop: 15,
    paddingHorizontal: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
    marginBottom: 12,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  statCard: {
    flex: 1,
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  statValue: {
    fontSize: 28,
    fontWeight: '700',
    color: 'white',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 13,
    color: 'white',
    fontWeight: '600',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  gridCard: {
    width: '48%',
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  gridIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  gridValue: {
    fontSize: 22,
    fontWeight: '700',
    color: '#333',
    marginBottom: 4,
  },
  gridLabel: {
    fontSize: 13,
    color: '#666',
  },
  topProductsCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  productRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  productRank: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#FF8C42',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  rankText: {
    fontSize: 12,
    fontWeight: '700',
    color: 'white',
  },
  productEmoji: {
    fontSize: 28,
    marginRight: 12,
  },
  productDetails: {
    flex: 1,
  },
  productName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  productStats: {
    fontSize: 13,
    color: '#666',
  },
  divider: {
    height: 1,
    backgroundColor: '#E0E0E0',
  },
  emptyText: {
    textAlign: 'center',
    fontSize: 15,
    color: '#999',
    paddingVertical: 20,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 18,
    borderRadius: 12,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  actionIcon: {
    fontSize: 24,
    marginRight: 15,
  },
  actionText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  actionArrow: {
    fontSize: 24,
    color: '#999',
  },
});
